// Stage 3C verification of the quiz_progress CAS RPC on the LOCAL Supabase stack.
//
//   node supabase/verification/stage3c-cas-rpc.mjs [--out result.json]
//
// Needs: `supabase start` running, both migrations applied, Docker (it runs psql
// inside the database container). It creates two temporary Auth users
// (stage3c-*@example.com) and a scratch database `stage3c_fresh`, and removes both
// at the end. It refuses to run against any API host other than localhost.
// It never prints keys, tokens or passwords. Not part of `npm test`.
import { execFileSync, execSync, spawn } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const DB_CONTAINER = process.env.STAGE3C_DB_CONTAINER ?? "supabase_db_ju-study-hub";
const SUBJECT = "stage3c";
const FRESH_DB = "stage3c_fresh";
const RUN = randomBytes(3).toString("hex");
const outIndex = process.argv.indexOf("--out");
const OUT = outIndex > 0 ? process.argv[outIndex + 1] : null;

// ---- stack ----------------------------------------------------------------
const status = execSync("npx --no-install supabase status -o json", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const stack = JSON.parse(status.slice(status.indexOf("{"), status.lastIndexOf("}") + 1));
const API = stack.API_URL;
const PUB = stack.PUBLISHABLE_KEY;
const SERVICE = stack.SERVICE_ROLE_KEY;
if (!["127.0.0.1", "localhost"].includes(new URL(API).hostname)) throw new Error("Refusing to run against a non-local API URL");

// ---- helpers --------------------------------------------------------------
const results = [];
function record(id, title, result, detail = "") {
    results.push({ id, title, result, detail });
    console.log(`${result.padEnd(5)} ${id.padEnd(4)} ${title}${detail ? `  [${detail}]` : ""}`);
}
const verdict = (ok) => (ok ? "PASS" : "FAIL");

function psqlArgs(db) {
    return ["exec", "-i", DB_CONTAINER, "psql", "-U", "postgres", "-h", "localhost", "-d", db, "-X", "-A", "-t", "-v", "ON_ERROR_STOP=1"];
}
function sql(text, db = "postgres") {
    return execFileSync("docker", psqlArgs(db), { input: text, encoding: "utf8" }).replace(/\r/g, "").trim();
}
function sqlJson(text, db = "postgres") {
    const out = sql(text, db);
    return out ? JSON.parse(out) : null;
}
function session(script, db = "postgres") {
    const startedAt = Date.now();
    return new Promise((resolve) => {
        const child = spawn("docker", psqlArgs(db), { stdio: ["pipe", "pipe", "pipe"] });
        let out = "", err = "";
        child.stdout.on("data", (d) => (out += d));
        child.stderr.on("data", (d) => (err += d));
        child.on("close", (code) => resolve({ code, out: out.replace(/\r/g, ""), err, ms: Date.now() - startedAt }));
        child.stdin.end(script);
    });
}

const op = () => randomUUID();
const chap = (name) => `${RUN}-${name}`;
const answersOf = (key, submitted = false) => ({ [key]: { optionId: "a", isSubmitted: submitted } });
const body = (chapter, expected, operation, action = "save", question = null, answers = {}) => ({
    p_subject_id: SUBJECT, p_chapter_id: chapter, p_expected_revision: expected, p_operation_id: operation,
    p_action: action, p_current_question_id: question, p_answers: answers,
});

async function http(path, { method = "GET", token, apikey = PUB, payload, headers = {} } = {}) {
    const response = await fetch(`${API}${path}`, {
        method,
        headers: { apikey, ...(token ? { authorization: `Bearer ${token}` } : {}), "content-type": "application/json", ...headers },
        body: payload === undefined ? undefined : JSON.stringify(payload),
    });
    const text = await response.text();
    let parsed;
    try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
    return { status: response.status, body: parsed };
}
const rpc = (token, payload) => http("/rest/v1/rpc/cas_quiz_progress", { method: "POST", token, payload });

function row(userId, chapter) {
    return sqlJson(`select row_to_json(t) from (select user_id, revision, current_question_id, answers, reset_at,
        last_operation_id, created_at, updated_at from public.quiz_progress
        where user_id = '${userId}' and subject_id = '${SUBJECT}' and chapter_id = '${chapter}') t;`);
}
const counts = () => sql(`select (select count(*) from auth.users) || '|' || (select count(*) from public.quiz_progress)
    || '|' || (select count(*) from public.bookmarks) || '|' || (select count(*) from public.mistakes)
    || '|' || (select count(*) from public.review_rounds);`);

// Since the email allowlist migration (D11), only listed emails can sign up and RLS
// checks the JWT email claim, so each temporary user is listed first and SQL sessions
// carry the email in their claims. Entries are removed in the cleanup below.
const emailOf = new Map();
const claims = (uid) => JSON.stringify({ sub: uid, role: "authenticated", email: emailOf.get(uid) });
async function signUp(label) {
    const email = `stage3c-${label}-${randomBytes(4).toString("hex")}@example.com`;
    sql(`insert into public.allowed_emails (email, note) values ('${email}', 'stage3c ${RUN}');`);
    const password = randomBytes(18).toString("base64url");
    const response = await http("/auth/v1/signup", { method: "POST", payload: { email, password } });
    if (!response.body?.access_token) throw new Error(`Auth sign-up failed (HTTP ${response.status})`);
    emailOf.set(response.body.user.id, email);
    return { id: response.body.user.id, token: response.body.access_token };
}

// A session that holds the row lock: runs one RPC call, sleeps, then commits.
const lockSession = (uid, chapter, expected, operation, question, hold, fn = "cas_quiz_progress") => `begin;
select set_config('request.jwt.claims', '${claims(uid)}', true) is not null;
set local role authenticated;
select 'RESULT:' || (r->>'status') || ':' || coalesce(r->>'revision', '') from
  (select public.${fn}('${SUBJECT}', '${chapter}', ${expected}, '${operation}', 'save', '${question}', '{}'::jsonb) as r) s;
select pg_sleep(${hold});
commit;`;
const resultOf = (out) => (out.split("\n").find((line) => line.startsWith("RESULT:")) ?? "").slice(7);

// ---- run ------------------------------------------------------------------
const initialCounts = counts();
let A, B;
const createdUsers = [];
try {
    A = await signUp("a"); createdUsers.push(A.id);
    B = await signUp("b"); createdUsers.push(B.id);
    console.log(`Stage 3C run ${RUN}; local counts before: users|quiz|bookmarks|mistakes|review = ${initialCounts}\n`);

    // B01 + C01 (isolation): same chapter, two owners
    {
        const ch = chap("b01");
        const a = await rpc(A.token, body(ch, 0, op(), "save", "q1", answersOf("q1")));
        const b = await rpc(B.token, body(ch, 0, op(), "save", "q9", answersOf("q9")));
        const ra = row(A.id, ch), rb = row(B.id, ch);
        const ok = a.body?.status === "applied" && a.body.revision === 1 && a.body.current?.user_id === A.id
            && b.body?.status === "applied" && b.body.revision === 1 && b.body.current?.user_id === B.id
            && ra?.revision === 1 && rb?.revision === 1 && ra.current_question_id === "q1" && rb.current_question_id === "q9"
            && Boolean(ra.created_at) && ra.created_at === ra.updated_at;
        record("B01", "two owners create the same chapter independently (rev 1, server timestamps)", verdict(ok));
        const seenA = await http(`/rest/v1/quiz_progress?subject_id=eq.${SUBJECT}&chapter_id=eq.${ch}&select=user_id`, { token: A.token });
        const seenB = await http(`/rest/v1/quiz_progress?subject_id=eq.${SUBJECT}&chapter_id=eq.${ch}&select=user_id`, { token: B.token });
        const cross = await http(`/rest/v1/quiz_progress?user_id=eq.${B.id}&select=user_id`, { token: A.token });
        record("C01a", "each owner reads only their own row over REST (RLS)", verdict(
            seenA.body?.length === 1 && seenA.body[0].user_id === A.id && seenB.body?.length === 1 && seenB.body[0].user_id === B.id
            && Array.isArray(cross.body) && cross.body.length === 0));
    }

    // B02: concurrent create race over REST
    {
        const bad = [];
        for (let i = 0; i < 25; i++) {
            const ch = chap(`b02-${i}`);
            const rs = await Promise.all([
                rpc(A.token, body(ch, 0, op(), "save", "q1", answersOf("q1"))),
                rpc(A.token, body(ch, 0, op(), "save", "q2", answersOf("q2"))),
            ]);
            const pair = rs.map((r) => r.body?.status).sort().join(",");
            if (pair !== "applied,conflict" || row(A.id, ch)?.revision !== 1) bad.push(`${i}:${pair}`);
        }
        record("B02", "25 concurrent create races (2 REST calls, expected 0): exactly one applied, one conflict", verdict(bad.length === 0), bad.join(" "));
    }

    // B03: concurrent update race over REST
    {
        const bad = [];
        for (let i = 0; i < 20; i++) {
            const ch = chap(`b03-${i}`);
            await rpc(A.token, body(ch, 0, op(), "save", "q0", answersOf("q0")));
            const ops = Array.from({ length: 6 }, op);
            const rs = await Promise.all(ops.map((o, k) => rpc(A.token, body(ch, 1, o, "save", `q${k}`, answersOf(`q${k}`, true)))));
            const winners = rs.map((r, k) => (r.body?.status === "applied" ? k : -1)).filter((k) => k >= 0);
            const losers = rs.filter((r) => r.body?.status === "conflict" && r.body.revision === 2);
            const final = row(A.id, ch);
            const winner = winners[0];
            if (winners.length !== 1 || losers.length !== 5 || final.revision !== 2 || final.last_operation_id !== ops[winner]
                || final.current_question_id !== `q${winner}` || Object.keys(final.answers).join() !== `q${winner}`) {
                bad.push(`${i}:winners=${winners.length},losers=${losers.length},rev=${final.revision}`);
            }
        }
        record("B03", "20 update races (6 concurrent saves at the same revision): one applied, five conflict, winner's snapshot kept", verdict(bad.length === 0), bad.join(" "));
    }

    // B02b / B03b: deterministic row-lock waits using two real PostgreSQL connections
    {
        const ch = chap("lock-create");
        const first = session(lockSession(A.id, ch, 0, op(), "q1", 3));
        await new Promise((r) => setTimeout(r, 1000));
        const second = await session(lockSession(A.id, ch, 0, op(), "q2", 0));
        const firstDone = await first;
        const ok = resultOf(firstDone.out) === "applied:1" && resultOf(second.out) === "conflict:1" && second.ms >= 1800 && row(A.id, ch)?.current_question_id === "q1";
        record("B02b", "create race held open by one connection: the second waits, then conflicts", verdict(ok), `second waited ${second.ms} ms`);
    }
    {
        const ch = chap("lock-update");
        await rpc(A.token, body(ch, 0, op(), "save", "q0", {}));
        const first = session(lockSession(A.id, ch, 1, op(), "q1", 3));
        await new Promise((r) => setTimeout(r, 1000));
        const second = await session(lockSession(A.id, ch, 1, op(), "q2", 0));
        const firstDone = await first;
        const ok = resultOf(firstDone.out) === "applied:2" && resultOf(second.out) === "conflict:2" && second.ms >= 1800 && row(A.id, ch)?.current_question_id === "q1";
        record("B03b", "update race held open by one connection: the second waits on FOR UPDATE, then conflicts", verdict(ok), `second waited ${second.ms} ms`);
    }

    // B04: invalid input is rejected with zero writes
    {
        const valid = (name) => body(chap(`b04-${name}`), 0, op(), "save", "q1", answersOf("q1"));
        const cases = {
            "expected missing": (() => { const p = valid("x1"); delete p.p_expected_revision; return p; })(),
            "expected null": { ...valid("x2"), p_expected_revision: null },
            "expected -1": { ...valid("x3"), p_expected_revision: -1 },
            "expected int64 max": { ...valid("x4"), p_expected_revision: "9223372036854775807" },
            "expected beyond int64": { ...valid("x5"), p_expected_revision: "9223372036854775808" },
            "expected 1.5": { ...valid("x6"), p_expected_revision: 1.5 },
            "operation null": { ...valid("x7"), p_operation_id: null },
            "operation nil uuid": { ...valid("x8"), p_operation_id: "00000000-0000-0000-0000-000000000000" },
            "operation malformed": { ...valid("x9"), p_operation_id: "not-a-uuid" },
            "subject empty": { ...valid("y1"), p_subject_id: "" },
            "subject blank": { ...valid("y2"), p_subject_id: "   " },
            "chapter empty": { ...valid("y3"), p_chapter_id: "" },
            "chapter null": { ...valid("y4"), p_chapter_id: null },
            "action unknown": { ...valid("y5"), p_action: "delete" },
            "action null": { ...valid("y6"), p_action: null },
            "answers array": { ...valid("y7"), p_answers: [] },
            "answers null": { ...valid("y8"), p_answers: null },
            "answers string": { ...valid("y9"), p_answers: "x" },
            "cursor blank": { ...valid("z1"), p_current_question_id: "  " },
            "reset with answers": { ...valid("z2"), p_action: "reset" },
            "reset with cursor only": { ...valid("z3"), p_action: "reset", p_answers: {} },
            "client-supplied user id": { ...valid("z4"), p_user_id: B.id },
        };
        const accepted = [];
        for (const [name, payload] of Object.entries(cases)) {
            const r = await rpc(A.token, payload);
            if (r.status < 400) accepted.push(`${name}->${r.status}`);
        }
        const written = sql(`select count(*) from public.quiz_progress where user_id = '${A.id}' and chapter_id like '${RUN}-b04-%';`);
        record("B04", `${Object.keys(cases).length} invalid calls are all rejected (HTTP 4xx) and write nothing`, verdict(accepted.length === 0 && written === "0"), accepted.join(" ") || `rows written: ${written}`);
    }

    // B05: retry and lost response
    {
        const ch = chap("b05");
        const o = op(), payload = answersOf("q1");
        await rpc(A.token, body(ch, 0, o, "save", "q1", payload));
        const before = row(A.id, ch);
        const retry = await rpc(A.token, body(ch, 0, o, "save", "q1", payload));
        const after = row(A.id, ch);
        record("B05a", "retry of the same operation returns already_applied and changes nothing", verdict(
            retry.body?.status === "already_applied" && retry.body.revision === 1 && before.updated_at === after.updated_at && after.revision === 1));
        const ch2 = chap("b05-lost"), o2 = op();
        await rpc(A.token, body(ch2, 0, o2, "save", "q1", payload)); // response deliberately ignored
        const refetch = await http(`/rest/v1/quiz_progress?subject_id=eq.${SUBJECT}&chapter_id=eq.${ch2}&select=revision,last_operation_id,current_question_id,answers`, { token: A.token });
        const seen = refetch.body?.[0];
        const acknowledged = seen?.last_operation_id === o2 && seen.revision === 1 && seen.current_question_id === "q1";
        const again = await rpc(A.token, body(ch2, 0, o2, "save", "q1", payload));
        record("B05b", "lost response: refetch proves the operation (id + next revision + snapshot), retry is already_applied", verdict(acknowledged && again.body?.status === "already_applied"));
    }

    // B06: operation-id reuse
    {
        const ch = chap("b06"), o1 = op(), o2 = op();
        await rpc(A.token, body(ch, 0, o1, "save", "q1", answersOf("q1")));
        const reused = await rpc(A.token, body(ch, 0, o1, "save", "q2", answersOf("q2")));
        const unchanged = row(A.id, ch);
        record("B06a", "same operation id as the last write with a different payload is rejected", verdict(
            reused.status === 400 && /operation_id_reused/.test(JSON.stringify(reused.body)) && unchanged.current_question_id === "q1" && unchanged.revision === 1));
        await rpc(A.token, body(ch, 1, o2, "save", "q3", answersOf("q3")));
        const old = await rpc(A.token, body(ch, 0, o1, "save", "q1", answersOf("q1")));
        record("B06b", "an older operation id cannot be acknowledged after another write: reported as conflict, nothing written", verdict(
            old.body?.status === "conflict" && old.body.revision === 2 && row(A.id, ch).revision === 2),
            "documented limit: no idempotency ledger");
        const recycled = await rpc(A.token, body(ch, 2, o1, "save", "q4", answersOf("q4")));
        record("B06c", "recycling an old operation id at the current revision is treated as a new intent", recycled.body?.status === "applied" ? "LIMIT" : "FAIL",
            "confirms the documented limit: only the last operation id is remembered");
    }

    // B07 + B08: reset, tombstone, stale writes, trigger-owned fields
    {
        const ch = chap("b07");
        const r1 = await rpc(A.token, body(ch, 0, op(), "reset", null, {}));
        const t1 = row(A.id, ch);
        const stale = await rpc(A.token, body(ch, 0, op(), "save", "q1", answersOf("q1")));
        const s2 = await rpc(A.token, body(ch, 1, op(), "save", "q1", answersOf("q1", true)));
        const afterSave = row(A.id, ch);
        const r3 = await rpc(A.token, body(ch, 2, op(), "reset", null, {}));
        const tombstone = row(A.id, ch);
        const staleAfterReset = await rpc(A.token, body(ch, 2, op(), "save", "q1", answersOf("q1")));
        const r4 = await rpc(A.token, body(ch, 3, op(), "reset", null, {}));
        const again = row(A.id, ch);
        const s5 = await rpc(A.token, body(ch, 4, op(), "save", "q2", answersOf("q2")));
        const r6 = await rpc(A.token, body(ch, 5, op(), "reset", null, {}));
        const second = row(A.id, ch);
        const ok = r1.body?.status === "applied" && t1.reset_at && t1.current_question_id === null && Object.keys(t1.answers).length === 0
            && stale.body?.status === "conflict" && stale.body.revision === 1
            && s2.body?.status === "applied" && afterSave.reset_at === null && afterSave.revision === 2
            && r3.body?.status === "applied" && tombstone.reset_at && tombstone.revision === 3
            && staleAfterReset.body?.status === "conflict" && staleAfterReset.body.revision === 3
            && r4.body?.status === "applied" && again.revision === 4 && again.reset_at === tombstone.reset_at
            && s5.body?.status === "applied"
            && r6.body?.status === "applied" && second.revision === 6 && second.reset_at && second.reset_at !== tombstone.reset_at;
        record("B07", "reset creates a tombstone, stale saves conflict, save from the tombstone revision clears it, repeated reset keeps the marker, a new reset gets a new time", verdict(ok));
        const ch2 = chap("b08");
        await rpc(A.token, body(ch2, 0, op(), "save", "q1", answersOf("q1")));
        const first = row(A.id, ch2);
        await new Promise((r) => setTimeout(r, 30));
        const o = op();
        const update = await rpc(A.token, body(ch2, 1, o, "save", "q2", answersOf("q2", true)));
        const next = row(A.id, ch2);
        const exists = await rpc(A.token, body(ch2, 0, op(), "save", "q3", {}));
        const missing = await rpc(A.token, body(chap("b08-missing"), 3, op(), "save", "q3", {}));
        record("B08", "update: revision +1, created_at kept, updated_at server-set, operation id stored; expected 0 on an existing row and expected >= 1 on a missing row conflict", verdict(
            update.body?.status === "applied" && next.revision === first.revision + 1 && next.created_at === first.created_at
            && new Date(next.updated_at) > new Date(first.updated_at) && next.last_operation_id === o
            && exists.body?.status === "conflict" && exists.body.revision === 2
            && missing.body?.status === "conflict" && missing.body.current === null));
    }

    // C01: who may call the RPC
    {
        const anon = await http("/rest/v1/rpc/cas_quiz_progress", { method: "POST", payload: body(chap("c01-anon"), 0, op(), "save", "q1", {}) });
        const service = await http("/rest/v1/rpc/cas_quiz_progress", { method: "POST", token: SERVICE, apikey: SERVICE, payload: body(chap("c01-svc"), 0, op(), "save", "q1", {}) });
        const helper = await http("/rest/v1/rpc/studyhub_current_uid", { method: "POST", token: A.token, payload: {} });
        const written = sql(`select count(*) from public.quiz_progress where chapter_id in ('${chap("c01-anon")}', '${chap("c01-svc")}');`);
        record("C01b", "anon, service_role and the uid helper are denied (42501 or not exposed); nothing written",
            verdict(anon.status >= 400 && service.status >= 400 && helper.status >= 400 && written === "0"),
            `anon ${anon.body?.code ?? anon.status}, service_role ${service.body?.code ?? service.status}, helper ${helper.body?.code ?? helper.status}`);
        const other = row(B.id, chap("b01"));
        record("C01c", "owner B's row is unchanged after all of owner A's operations", verdict(other?.revision === 1 && other.current_question_id === "q9"));
    }

    // C02: direct write paths are closed
    {
        const ch = chap("c02");
        await rpc(A.token, body(ch, 0, op(), "save", "q1", answersOf("q1")));
        const snapshot = sql(`select md5(string_agg(t::text, '|' order by chapter_id)) from public.quiz_progress t where subject_id = '${SUBJECT}';`);
        const insert = await http("/rest/v1/quiz_progress", { method: "POST", token: A.token, payload: { subject_id: SUBJECT, chapter_id: chap("c02-direct") } });
        const upsert = await http("/rest/v1/quiz_progress?on_conflict=user_id,subject_id,chapter_id", { method: "POST", token: A.token,
            headers: { prefer: "resolution=merge-duplicates" }, payload: { subject_id: SUBJECT, chapter_id: ch, answers: {} } });
        const patch = await http(`/rest/v1/quiz_progress?subject_id=eq.${SUBJECT}&chapter_id=eq.${ch}`, { method: "PATCH", token: A.token, payload: { answers: {} } });
        const patchRevision = await http(`/rest/v1/quiz_progress?subject_id=eq.${SUBJECT}&chapter_id=eq.${ch}`, { method: "PATCH", token: A.token, payload: { revision: 99 } });
        const remove = await http(`/rest/v1/quiz_progress?subject_id=eq.${SUBJECT}&chapter_id=eq.${ch}`, { method: "DELETE", token: A.token });
        const denied = [insert, upsert, patch, patchRevision, remove].map((r) => (r.status >= 400 && r.body?.code === "42501") ? "42501" : `HTTP ${r.status}`);
        const unchanged = sql(`select md5(string_agg(t::text, '|' order by chapter_id)) from public.quiz_progress t where subject_id = '${SUBJECT}';`) === snapshot;
        record("C02a", "direct REST INSERT, upsert, PATCH (answers and revision) and DELETE as an owner are all denied (42501); rows unchanged",
            verdict(denied.every((d) => d === "42501") && unchanged), denied.join(", "));
        const own = await http(`/rest/v1/quiz_progress?subject_id=eq.${SUBJECT}&chapter_id=eq.${ch}&select=revision`, { token: A.token });
        const anonRead = await http("/rest/v1/quiz_progress?select=user_id");
        record("C02b", "an owner can still read their own row; anon cannot read the table", verdict(own.body?.[0]?.revision === 1 && anonRead.status >= 400 && anonRead.body?.code === "42501"));
        const graphql = await http("/graphql/v1", { method: "POST", token: A.token, payload: { query: "{ __typename }" } });
        const off = /pg_graphql extension is not enabled/.test(JSON.stringify(graphql.body));
        record("C02c", "GraphQL write path", off ? "N/A" : "FAIL", off ? "pg_graphql is not enabled on this stack, so there is no GraphQL write path" : `unexpected GraphQL response (HTTP ${graphql.status}); review mutations manually`);
    }

    // C03: inventory of every way to write the table
    {
        const writers = sqlJson(`select coalesce(json_agg(json_build_object('role', rolname, 'super', rolsuper, 'bypassrls', rolbypassrls)), '[]'::json) from pg_roles r
            where has_table_privilege(r.oid, 'public.quiz_progress', 'INSERT') or has_table_privilege(r.oid, 'public.quiz_progress', 'UPDATE')
               or has_table_privilege(r.oid, 'public.quiz_progress', 'DELETE') or has_table_privilege(r.oid, 'public.quiz_progress', 'TRUNCATE')
               or has_column_privilege(r.oid, 'public.quiz_progress', 'answers', 'INSERT') or has_column_privilege(r.oid, 'public.quiz_progress', 'answers', 'UPDATE')
               or has_column_privilege(r.oid, 'public.quiz_progress', 'revision', 'UPDATE');`);
        const untrusted = writers.filter((w) => !w.super && !w.bypassrls).map((w) => w.role).sort();
        const members = sqlJson(`select coalesce(json_agg(pg_get_userbyid(member)), '[]'::json) from pg_auth_members where roleid = 'pg_write_all_data'::regrole;`);
        const clientRoles = sqlJson(`select json_agg(json_build_object('role', r, 'writeAll', pg_has_role(r, 'pg_write_all_data', 'USAGE'))) from unnest(array['anon','authenticated','authenticator','studyhub_quiz_rpc']) r;`);
        record("C03a", "only trusted roles can write quiz_progress; the one non-bypass writer is the definer role; no client role reaches pg_write_all_data",
            verdict(untrusted.join() === "pg_write_all_data,studyhub_quiz_rpc" && clientRoles.every((c) => !c.writeAll)),
            `bypass/super writers: ${writers.filter((w) => w.super || w.bypassrls).map((w) => w.role).sort().join(" ")}; pg_write_all_data members: ${members.join(" ")}`);
        const publicGrants = sql(`select count(*) from pg_class c, aclexplode(c.relacl) a where c.oid = 'public.quiz_progress'::regclass and a.grantee = 0;`);
        const views = sql(`select count(*) from pg_rewrite r join pg_depend d on d.objid = r.oid join pg_class c on c.oid = r.ev_class
            where d.refobjid = 'public.quiz_progress'::regclass and c.relkind in ('v', 'm');`);
        const rules = sql(`select count(*) from pg_rules where tablename = 'quiz_progress';`);
        const triggers = sql(`select string_agg(tgname, ',') from pg_trigger where tgrelid = 'public.quiz_progress'::regclass and not tgisinternal;`);
        const rls = sql(`select relrowsecurity from pg_class where oid = 'public.quiz_progress'::regclass;`);
        record("C03b", "no PUBLIC grant, no view or rule over the table, a single trigger, RLS enabled",
            verdict(publicGrants === "0" && views === "0" && rules === "0" && triggers === "quiz_progress_touch" && rls === "t"));
        const writing = sqlJson(`select json_agg(json_build_object('fn', p.proname, 'schema', n.nspname, 'secdef', p.prosecdef, 'authExec', has_function_privilege('authenticated', p.oid, 'EXECUTE'), 'anonExec', has_function_privilege('anon', p.oid, 'EXECUTE')) order by p.proname)
            from pg_proc p join pg_namespace n on n.oid = p.pronamespace where p.prosrc ilike '%quiz_progress%' and n.nspname not in ('pg_catalog', 'information_schema');`);
        const definers = sqlJson(`select coalesce(json_agg(p.proname order by p.proname), '[]'::json) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'public' and p.prosecdef and has_function_privilege('authenticated', p.oid, 'EXECUTE');`);
        const callable = writing.filter((f) => f.authExec || f.anonExec).map((f) => f.fn);
        // studyhub_is_allowed (allowlist migration, D11) is a read-only SECURITY DEFINER that
        // only reads public.allowed_emails for the caller's own JWT; it never mentions quiz_progress.
        record("C03c", "the only function that mentions quiz_progress and is callable by clients is cas_quiz_progress; the only other client-callable SECURITY DEFINER in public is the read-only allowlist check",
            verdict(callable.join() === "cas_quiz_progress" && definers.join() === "cas_quiz_progress,studyhub_is_allowed"),
            `functions mentioning the table: ${writing.map((f) => f.fn).join(" ")}; client-callable definers: ${definers.join(" ")}`);
        const attrs = sqlJson(`select json_build_object('login', rolcanlogin, 'inherit', rolinherit, 'bypass', rolbypassrls, 'super', rolsuper,
            'canCreate', has_schema_privilege('studyhub_quiz_rpc', 'public', 'CREATE'),
            'owner', (select pg_get_userbyid(proowner) from pg_proc where proname = 'cas_quiz_progress'),
            'config', (select proconfig from pg_proc where proname = 'cas_quiz_progress'),
            'helperConfig', (select proconfig from pg_proc where proname = 'studyhub_current_uid'),
            'setMembers', (select count(*) from pg_auth_members where roleid = 'studyhub_quiz_rpc'::regrole and set_option))
            from pg_roles where rolname = 'studyhub_quiz_rpc';`);
        record("C03d", "definer role is NOLOGIN/NOINHERIT/NOBYPASSRLS, owns the RPC, has no CREATE on public, nobody holds SET on it, both functions pin search_path",
            verdict(!attrs.login && !attrs.inherit && !attrs.bypass && !attrs.super && !attrs.canCreate && attrs.owner === "studyhub_quiz_rpc"
                && attrs.setMembers === 0 && attrs.config?.includes('search_path=""') && attrs.helperConfig?.includes('search_path=""')));
    }

    // C04: atomic rollback of an aborted outer transaction
    {
        const ch = chap("c04");
        await rpc(A.token, body(ch, 0, op(), "save", "q0", {}));
        const out = await session(`begin;
select set_config('request.jwt.claims', '${claims(A.id)}', true) is not null;
set local role authenticated;
select 'RESULT:' || (r->>'status') || ':' || (r->>'revision') from (select public.cas_quiz_progress('${SUBJECT}', '${ch}', 1, '${op()}', 'save', 'q1', '{}'::jsonb) as r) s;
rollback;`);
        record("C04", "an RPC call inside a transaction that later rolls back leaves no trace", verdict(resultOf(out.out) === "applied:2" && row(A.id, ch).revision === 1 && row(A.id, ch).current_question_id === "q0"));
    }

    // R01: apply both migrations to a fresh database while the cluster role already exists
    {
        const core = readFileSync(new URL("../migrations/20261022100804_create_core_schema.sql", import.meta.url), "utf8");
        const rpcSql = readFileSync(new URL("../migrations/20261022175648_quiz_progress_cas_rpc.sql", import.meta.url), "utf8");
        const roleBefore = sql(`select count(*) from pg_roles where rolname = 'studyhub_quiz_rpc';`);
        sql(`drop database if exists ${FRESH_DB};`);
        sql(`create database ${FRESH_DB};`);
        try {
            sql(`create schema auth;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claim.sub', true), ''),
    (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub'))::uuid $$;
grant usage on schema auth, public to anon, authenticated, service_role;
alter default privileges for role postgres in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges for role postgres in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges for role postgres in schema public grant all on functions to anon, authenticated, service_role;`, FRESH_DB);
            sql(core, FRESH_DB);
            sql(rpcSql, FRESH_DB);
            const uid = randomUUID();
            const smoke = sql(`insert into auth.users (id) values ('${uid}');
begin;
select set_config('request.jwt.claims', '{"sub":"${uid}","role":"authenticated"}', true) is not null;
set local role authenticated;
select 'RESULT:' || (r->>'status') || ':' || (r->>'revision') from (select public.cas_quiz_progress('${SUBJECT}', 'fresh', 0, '${op()}', 'save', 'q1', '{}'::jsonb) as r) s;
select 'RESULT:' || (r->>'status') || ':' || (r->>'revision') from (select public.cas_quiz_progress('${SUBJECT}', 'fresh', 0, '${op()}', 'save', 'q2', '{}'::jsonb) as r) s;
rollback;`, FRESH_DB).split("\n").filter((l) => l.startsWith("RESULT:")).map((l) => l.slice(7));
            const state = sqlJson(`select json_build_object('owner', (select pg_get_userbyid(proowner) from pg_proc where proname = 'cas_quiz_progress'),
                'authExec', has_function_privilege('authenticated', 'public.cas_quiz_progress(text,text,bigint,uuid,text,text,jsonb)', 'EXECUTE'),
                'anonExec', has_function_privilege('anon', 'public.cas_quiz_progress(text,text,bigint,uuid,text,text,jsonb)', 'EXECUTE'),
                'serviceExec', has_function_privilege('service_role', 'public.cas_quiz_progress(text,text,bigint,uuid,text,text,jsonb)', 'EXECUTE'),
                'authWrite', has_table_privilege('authenticated', 'public.quiz_progress', 'INSERT') or has_table_privilege('authenticated', 'public.quiz_progress', 'UPDATE'),
                'authRead', has_table_privilege('authenticated', 'public.quiz_progress', 'SELECT'),
                'helperAuth', has_function_privilege('authenticated', 'public.studyhub_current_uid()', 'EXECUTE'),
                'canCreate', has_schema_privilege('studyhub_quiz_rpc', 'public', 'CREATE'),
                'setMembers', (select count(*) from pg_auth_members where roleid = 'studyhub_quiz_rpc'::regrole and set_option));`, FRESH_DB);
            const ok = roleBefore === "1" && state.owner === "studyhub_quiz_rpc" && state.authExec && !state.anonExec && !state.serviceExec
                && !state.authWrite && state.authRead && !state.helperAuth && !state.canCreate && state.setMembers === 0
                && smoke.join() === "applied:1,conflict:1";
            record("R01", "emulated fresh-database apply: core then RPC migration run clean while the cluster role already exists; same privileges and behavior", verdict(ok),
                "emulation with a stub auth schema and Supabase default privileges; NOT `supabase db reset`");

            // N01: negative control. The same two-connection lock test must catch a deliberately
            // broken variant (no row lock, no revision predicate) as a lost update.
            const original = rpcSql.match(/create function public\.cas_quiz_progress\([\s\S]*?\n\$\$;/)?.[0];
            if (!original || !/\n\s+for update;/.test(original) || !/ and revision = p_expected_revision/.test(original)) {
                throw new Error("Cannot build the mutant: the RPC text no longer matches the expected shape");
            }
            const mutant = original.replace("public.cas_quiz_progress(", "public.cas_quiz_progress_mutant(")
                .replace(/\n\s+for update;/, ";").replace(/ and revision = p_expected_revision/, "");
            sql(mutant, FRESH_DB);
            const lostUpdate = async (fn, label) => {
                const ch = `${RUN}-${label}`;
                sql(`insert into public.quiz_progress (user_id, subject_id, chapter_id) values ('${uid}', '${SUBJECT}', '${ch}');`, FRESH_DB);
                const first = session(lockSession(uid, ch, 1, op(), "q1", 3, fn), FRESH_DB);
                await new Promise((r) => setTimeout(r, 1000));
                const second = await session(lockSession(uid, ch, 1, op(), "q2", 0, fn), FRESH_DB);
                return [resultOf((await first).out), resultOf(second.out)];
            };
            const sound = await lostUpdate("cas_quiz_progress", "n01-real");
            const broken = await lostUpdate("cas_quiz_progress_mutant", "n01-mutant");
            record("N01", "negative control: the lock test passes for the real RPC and exposes a lost update in a broken variant",
                verdict(sound.join() === "applied:2,conflict:2" && broken.join() === "applied:2,applied:3"),
                `real: ${sound.join(" / ")}; without FOR UPDATE and revision predicate: ${broken.join(" / ")}`);
        } finally {
            sql(`drop database if exists ${FRESH_DB};`);
        }
    }
} finally {
    // Remove only what this run created.
    for (const id of createdUsers) {
        try { await http(`/auth/v1/admin/users/${id}`, { method: "DELETE", token: SERVICE, apikey: SERVICE }); } catch { /* checked below */ }
    }
    const left = sql(`select count(*) from public.quiz_progress where subject_id = '${SUBJECT}';`);
    if (left !== "0") sql(`delete from public.quiz_progress where subject_id = '${SUBJECT}';`);
    sql(`delete from public.allowed_emails where note = 'stage3c ${RUN}';`);
    if (createdUsers.length) sql(`delete from auth.users where id in (${createdUsers.map((id) => `'${id}'`).join(",")});`);
    const finalCounts = counts();
    record("CLN", "fixtures removed: row counts are back to the starting values, scratch database dropped",
        verdict(finalCounts === initialCounts && sql(`select count(*) from pg_database where datname = '${FRESH_DB}';`) === "0"),
        `before ${initialCounts}, after ${finalCounts}`);
}

const tally = results.reduce((t, r) => ({ ...t, [r.result]: (t[r.result] ?? 0) + 1 }), {});
console.log(`\nSummary: ${JSON.stringify(tally)}`);
if (OUT) writeFileSync(OUT, JSON.stringify({ run: RUN, summary: tally, results }, null, 2));
process.exit(results.some((r) => r.result === "FAIL") ? 1 : 0);
