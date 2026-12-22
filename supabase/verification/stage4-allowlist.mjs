// Verification of the email allowlist (decision D11) on the LOCAL Supabase stack.
//
//   node supabase/verification/stage4-allowlist.mjs
//
// Needs: `supabase start` running with the before_user_created hook enabled in
// supabase/config.toml, all migrations applied, Docker (psql runs inside the database
// container). It adds temporary emails (allowlist-*@example.com) to the allowlist,
// creates Auth users for them and removes both at the end. It refuses to run against
// any API host other than localhost. It never prints keys, tokens or passwords.
// Not part of `npm test`.
import { execFileSync, execSync } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";

const DB_CONTAINER = process.env.STAGE4_DB_CONTAINER ?? "supabase_db_ju-study-hub";
const RUN = randomBytes(3).toString("hex");

const status = execSync("npx --no-install supabase status -o json", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const stack = JSON.parse(status.slice(status.indexOf("{"), status.lastIndexOf("}") + 1));
const API = stack.API_URL;
const PUB = stack.PUBLISHABLE_KEY;
const SERVICE = stack.SERVICE_ROLE_KEY;
if (!["127.0.0.1", "localhost"].includes(new URL(API).hostname)) throw new Error("Refusing to run against a non-local API URL");

const results = [];
function record(id, title, ok, detail = "") {
    const result = ok === null ? "INFO" : ok ? "PASS" : "FAIL";
    results.push({ id, title, result, detail });
    console.log(`${result.padEnd(5)} ${id.padEnd(4)} ${title}${detail ? `  [${detail}]` : ""}`);
}
function sql(text, quiet = false) {
    return execFileSync("docker", ["exec", "-i", DB_CONTAINER, "psql", "-U", "postgres", "-h", "localhost", "-d", "postgres",
        "-X", "-A", "-t", "-v", "ON_ERROR_STOP=1"], { input: text, encoding: "utf8", stdio: ["pipe", "pipe", quiet ? "ignore" : "inherit"] })
        .replace(/\r/g, "").trim();
}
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
const email = (label) => `allowlist-${label}-${RUN}@example.com`;
const password = () => randomBytes(18).toString("base64url");
const userCount = (address) => Number(sql(`select count(*) from auth.users where lower(email) = '${address.toLowerCase()}';`));
const allow = (address) => sql(`insert into public.allowed_emails (email, note) values ('${address}', 'stage4 verification ${RUN}');`);
const disallow = (address) => sql(`delete from public.allowed_emails where email = '${address}';`);
const bookmarkBody = (question) => ({ subject_id: "allowlist", chapter_id: RUN, question_id: question });
const casBody = (chapter) => ({ p_subject_id: "allowlist", p_chapter_id: chapter, p_expected_revision: 0,
    p_operation_id: randomUUID(), p_action: "save", p_current_question_id: "q1", p_answers: {} });

const createdEmails = [];
const allowedEmails = [];
try {
    // ---- layer 1: the Auth hook --------------------------------------------------
    const stranger = email("stranger");
    createdEmails.push(stranger);
    const rejected = await http("/auth/v1/signup", { method: "POST", payload: { email: stranger, password: password() } });
    record("A01", "sign-up with an email not on the list is rejected and creates no user",
        rejected.status === 403 && !rejected.body?.access_token && userCount(stranger) === 0,
        `HTTP ${rejected.status}, users ${userCount(stranger)}`);

    const friend = email("friend");
    createdEmails.push(friend);
    allow(friend); allowedEmails.push(friend);
    const friendPassword = password();
    const accepted = await http("/auth/v1/signup", { method: "POST", payload: { email: friend.toUpperCase(), password: friendPassword } });
    const token = accepted.body?.access_token;
    record("A02", "sign-up with a listed email succeeds, matching case-insensitively",
        accepted.status === 200 && Boolean(token) && userCount(friend) === 1, `HTTP ${accepted.status}`);

    const adminTry = email("admin");
    createdEmails.push(adminTry);
    const admin = await http("/auth/v1/admin/users", { method: "POST", token: SERVICE, apikey: SERVICE,
        payload: { email: adminTry, password: password(), email_confirm: true } });
    record("A03", "admin API (service role) creating an unlisted user", null,
        `HTTP ${admin.status}, users ${userCount(adminTry)}; the hook ${userCount(adminTry) === 0 ? "also applies" : "does not apply"} to the admin API`);

    record("A04", "invalid entries are refused by the table (upper case, spaces, empty)",
        ["'Ju@Example.com'", "' ju@example.com'", "''"].every((value) => {
            try { sql(`insert into public.allowed_emails (email) values (${value});`, true); return false; } catch { return true; }
        }));

    // ---- layer 2: RLS ---------------------------------------------------------
    const read = () => http(`/rest/v1/bookmarks?subject_id=eq.allowlist&chapter_id=eq.${RUN}&select=question_id`, { token });
    const insert = await http("/rest/v1/bookmarks", { method: "POST", token, payload: bookmarkBody("q1"), headers: { prefer: "return=minimal" } });
    const firstRead = await read();
    const rpc = await http("/rest/v1/rpc/cas_quiz_progress", { method: "POST", token, payload: casBody(`${RUN}-a`) });
    record("B01", "listed user writes and reads own bookmarks and calls the quiz RPC",
        insert.status === 201 && firstRead.body?.length === 1 && rpc.body?.status === "applied",
        `insert ${insert.status}, read ${firstRead.body?.length}, rpc ${rpc.body?.status ?? rpc.status}`);

    disallow(friend);
    const hiddenRead = await read();
    const blockedInsert = await http("/rest/v1/bookmarks", { method: "POST", token, payload: bookmarkBody("q2"), headers: { prefer: "return=minimal" } });
    const blockedUpdate = await http(`/rest/v1/bookmarks?subject_id=eq.allowlist&chapter_id=eq.${RUN}&question_id=eq.q1`,
        { method: "PATCH", token, payload: { is_present: false }, headers: { prefer: "return=representation" } });
    const blockedRpc = await http("/rest/v1/rpc/cas_quiz_progress", { method: "POST", token, payload: casBody(`${RUN}-b`) });
    const stillThere = sql(`select count(*) from public.bookmarks where subject_id = 'allowlist' and chapter_id = '${RUN}' and is_present;`);
    record("B02", "after removal from the list, the same session can no longer read or write",
        Array.isArray(hiddenRead.body) && hiddenRead.body.length === 0
            && blockedInsert.status === 403
            && Array.isArray(blockedUpdate.body) && blockedUpdate.body.length === 0
            && blockedRpc.status >= 400
            && stillThere === "1",
        `read ${hiddenRead.body?.length}, insert ${blockedInsert.status}, update rows ${blockedUpdate.body?.length}, rpc ${blockedRpc.status}, rows kept ${stillThere}`);

    const signIn = await http("/auth/v1/token?grant_type=password", { method: "POST", payload: { email: friend, password: friendPassword } });
    record("B03", "a removed user can still sign in (hook only guards creation); RLS is what blocks data", null,
        `sign-in HTTP ${signIn.status}`);

    allow(friend);
    const back = await read();
    record("B04", "re-adding the email restores access to the kept data", back.body?.length === 1, `read ${back.body?.length}`);

    // ---- the list itself --------------------------------------------------------
    const anonList = await http("/rest/v1/allowed_emails?select=email");
    const userList = await http("/rest/v1/allowed_emails?select=email", { token });
    const userRpc = await http("/rest/v1/rpc/studyhub_is_allowed", { method: "POST", token, payload: {} });
    const anonRpc = await http("/rest/v1/rpc/studyhub_is_allowed", { method: "POST", payload: {} });
    const hookRpc = await http("/rest/v1/rpc/studyhub_before_user_created", { method: "POST", token, payload: { event: {} } });
    record("C01", "anon and signed-in clients cannot read the list or call the hook",
        anonList.status >= 400 && userList.status >= 400 && hookRpc.status >= 400,
        `anon ${anonList.status}, user ${userList.status}, hook ${hookRpc.status}`);
    record("C02", "studyhub_is_allowed only answers for the caller's own JWT (true for a listed user, closed to anon)",
        userRpc.status === 200 && userRpc.body === true && anonRpc.status >= 400,
        `user ${userRpc.status} ${JSON.stringify(userRpc.body)}, anon ${anonRpc.status}`);
} finally {
    for (const address of allowedEmails) { try { disallow(address); } catch { /* checked below */ } }
    sql(`delete from public.bookmarks where subject_id = 'allowlist';
         delete from public.quiz_progress where subject_id = 'allowlist';
         delete from auth.users where email like 'allowlist-%-${RUN}@example.com';
         delete from public.allowed_emails where note = 'stage4 verification ${RUN}';`);
    const left = sql(`select (select count(*) from auth.users where email like 'allowlist-%-${RUN}@example.com')
        + (select count(*) from public.allowed_emails where note like 'stage4 verification ${RUN}');`);
    record("Z01", "cleanup removed temporary users, rows and list entries", left === "0", `left ${left}`);
}

const failed = results.filter((r) => r.result === "FAIL").length;
console.log(`\n${results.filter((r) => r.result === "PASS").length} PASS, ${failed} FAIL, ${results.filter((r) => r.result === "INFO").length} INFO`);
process.exitCode = failed ? 1 : 0;
