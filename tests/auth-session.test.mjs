import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const compile = file => ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const plain = value => JSON.parse(JSON.stringify(value));

const A = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';
const B = 'b1ffcd00-8d1c-4f09-ac7e-7cc0ce491b22';
const guest = { kind: 'guest' };
const user = userId => ({ kind: 'user', userId });
const CONFIGURED = { NEXT_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:54321', NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test' };

function authSession() {
    const exports = {};
    vm.runInNewContext(compile('lib/auth-session.ts'), { exports, URL, URLSearchParams });
    return exports;
}

function source({ env = 'production', configured = true, getSession, stored = null, hint = null } = {}) {
    const identity = {};
    vm.runInNewContext(compile('lib/identity.ts'), { exports: identity });
    const session = authSession();
    const reads = [];
    const listeners = new Map();
    const window = {
        localStorage: { getItem(key) { reads.push(key); return key === session.AUTH_STORAGE_KEY ? stored : hint; } },
        addEventListener(name, listener) { listeners.set(name, listener); },
        removeEventListener(name, listener) { if (listeners.get(name) === listener) listeners.delete(name); },
    };
    let clientLoads = 0;
    const exports = {};
    vm.runInNewContext(compile('lib/identity-source.ts'), {
        exports,
        process: { env: { NODE_ENV: env, ...(configured ? CONFIGURED : {}) } },
        window,
        require(id) {
            if (id === './identity') return identity;
            if (id === './auth-session') return session;
            if (id === './supabase-client') {
                clientLoads++;
                return { getSupabaseClient: () => ({ auth: { getSession } }) };
            }
            throw new Error(`Unexpected import: ${id}`);
        },
    });
    return { source: exports, session, reads, listeners, loads: () => clientLoads };
}

test('sign-in is configured only with both public values and a real http(s) URL', () => {
    const { supabaseConfigFrom } = authSession();
    assert.deepEqual(plain(supabaseConfigFrom(' http://127.0.0.1:54321 ', ' key ')), { url: 'http://127.0.0.1:54321', publishableKey: 'key' });
    assert.ok(supabaseConfigFrom('https://abc.supabase.co', 'sb_publishable_x'));
    for (const [url, key] of [[undefined, 'k'], ['http://x', undefined], ['', 'k'], ['http://x', '  '], ['not a url', 'k'], ['javascript:alert(1)', 'k'], [1, 'k']]) {
        assert.equal(supabaseConfigFrom(url, key), null, JSON.stringify([url, key]));
    }
});

test('the session and notice keys stay outside the app data prefix the Stage 1 capture guards', () => {
    const { AUTH_STORAGE_KEY, AUTH_NOTICE_KEY, AUTH_CALLBACK_PATH } = authSession();
    for (const key of [AUTH_STORAGE_KEY, AUTH_NOTICE_KEY]) {
        assert.ok(!key.startsWith('ju-study-hub:') && !key.startsWith('ju-study-hub-account'), key);
    }
    const config = fs.readFileSync('supabase/config.toml', 'utf8');
    assert.ok(config.includes(`http://127.0.0.1:3000${AUTH_CALLBACK_PATH}"`), 'the callback path is on the local redirect allow list');
    assert.ok(fs.existsSync(`app${AUTH_CALLBACK_PATH}/page.tsx`), 'the callback page exists');
});

test('callback errors become a notice; the allowlist rejection is recognised, a plain cancel is not an error of the list', () => {
    const { callbackOutcome } = authSession();
    assert.deepEqual(plain(callbackOutcome('?code=abc', '')), { kind: 'none' });
    assert.deepEqual(plain(callbackOutcome('', '')), { kind: 'none' });
    const hook = new URLSearchParams({ error: 'server_error', error_code: 'unexpected_failure', error_description: 'Email này chưa được cấp quyền dùng Ju Study Hub.' });
    assert.deepEqual(plain(callbackOutcome(`?${hook}`, '')), { kind: 'error', notice: 'not-allowed' });
    assert.deepEqual(plain(callbackOutcome('', `#${hook}`)), { kind: 'error', notice: 'not-allowed' }, 'the hash form is read too');
    assert.deepEqual(plain(callbackOutcome('?error=access_denied&error_code=hook_failed', '')), { kind: 'error', notice: 'not-allowed' });
    assert.deepEqual(plain(callbackOutcome('?error=access_denied&error_description=The+user+denied', '')), { kind: 'error', notice: 'cancelled' });
    assert.deepEqual(plain(callbackOutcome('?error=server_error', '')), { kind: 'error', notice: 'failed' });
});

test('notices are a closed set with Vietnamese text', () => {
    const { parseAuthNotice, AUTH_NOTICE_TEXT } = authSession();
    for (const notice of Object.keys(AUTH_NOTICE_TEXT)) assert.equal(parseAuthNotice(notice), notice);
    for (const bad of [null, '', 'toString', '__proto__', 'x', 1]) assert.equal(parseAuthNotice(bad), null, String(bad));
});

test('the stored session yields its user ID, nothing for no session, and undefined for anything unexpected', () => {
    const { userIdFromStoredSession } = authSession();
    assert.equal(userIdFromStoredSession(null), null);
    assert.equal(userIdFromStoredSession(JSON.stringify({ access_token: 'x', user: { id: A } })), A);
    for (const bad of ['', '{', 'null', '[]', '{}', '{"user":null}', '{"user":{"id":1}}']) {
        assert.equal(userIdFromStoredSession(bad), undefined, bad);
    }
});

test('configured: the Supabase session decides the identity, and no session is the guest', async () => {
    const signedIn = source({ getSession: async () => ({ data: { session: { user: { id: A.toUpperCase() } } }, error: null }) });
    assert.deepEqual(plain(await signedIn.source.resolveIdentity()), user(A));
    assert.deepEqual(signedIn.reads, [], 'production never reads the development hint');
    const signedOut = source({ getSession: async () => ({ data: { session: null }, error: null }) });
    assert.deepEqual(plain(await signedOut.source.resolveIdentity()), guest);
    const broken = source({ getSession: async () => ({ data: { session: { user: { id: 'x' } } }, error: null }) });
    await assert.rejects(broken.source.resolveIdentity(), /Invalid session user/);
});

test('configured: when the SDK cannot load the session, the stored owner is kept, never a guessed guest', async () => {
    const failing = async () => ({ data: { session: null }, error: new Error('network') });
    const offline = source({ getSession: failing, stored: JSON.stringify({ user: { id: B } }) });
    assert.deepEqual(plain(await offline.source.resolveIdentity()), user(B));
    assert.deepEqual(plain(await source({ getSession: failing, stored: null }).source.resolveIdentity()), guest);
    await assert.rejects(source({ getSession: failing, stored: '{"user":{}}' }).source.resolveIdentity(), /Invalid session user/);
    await assert.rejects(source({ getSession: failing, stored: JSON.stringify({ user: { id: 'nope' } }) }).source.resolveIdentity(), /Invalid session user/);
});

test('not configured: the SDK is never loaded; in development the hint still wins over a real session', async () => {
    const off = source({ configured: false, getSession: async () => { throw new Error('must not run'); } });
    assert.deepEqual(plain(await off.source.resolveIdentity()), guest);
    assert.equal(off.loads(), 0);
    const dev = source({ env: 'development', hint: B, getSession: async () => ({ data: { session: { user: { id: A } } }, error: null }) });
    assert.deepEqual(plain(await dev.source.resolveIdentity()), user(B));
    assert.equal(dev.loads(), 0);
});

test('configured: another tab writing the session key is an identity change, even in production', () => {
    const { source: s, session, listeners } = source({ getSession: async () => ({}) });
    let calls = 0;
    const stop = s.subscribeIdentityChange(() => { calls++; });
    const listener = listeners.get('storage');
    listener({ key: 'ju-study-hub:bookmarks:v1' });
    listener({ key: s.DEV_IDENTITY_KEY });
    assert.equal(calls, 0, 'production ignores the development hint');
    listener({ key: session.AUTH_STORAGE_KEY });
    listener({ key: null });
    assert.equal(calls, 2);
    stop();
    assert.equal(listeners.has('storage'), false);
});

test('the SDK is imported in one module only, and only lazily, so guests and pages do not pay for it upfront', () => {
    const files = ['app', 'components', 'hooks', 'lib', 'data'].flatMap(function walk(directory) {
        return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
            const file = path.join(directory, entry.name);
            if (entry.isDirectory()) return walk(file);
            return /\.(ts|tsx)$/.test(entry.name) ? [file] : [];
        });
    });
    const sdk = files.filter(file => fs.readFileSync(file, 'utf8').includes('@supabase/supabase-js'));
    assert.deepEqual(sdk.map(path.normalize), [path.normalize('lib/supabase-client.ts')]);
    for (const file of files) {
        const text = fs.readFileSync(file, 'utf8');
        assert.doesNotMatch(text, /^import[^;]*supabase-client/m, `${file} must import the client with import(), not statically`);
    }
});
