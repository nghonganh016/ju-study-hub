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

// Fresh module instances per call, so module state never leaks between tests.
function freshActive() {
    const identity = {};
    vm.runInNewContext(compile('lib/identity.ts'), { exports: identity });
    const active = {};
    vm.runInNewContext(compile('lib/active-identity.ts'), {
        exports: active,
        require(id) {
            if (id === './identity') return identity;
            throw new Error(`Unexpected import: ${id}`);
        },
    });
    return { identity, active };
}
function freshSource({ env = 'development', window, supabase = {} } = {}) {
    const identity = {};
    vm.runInNewContext(compile('lib/identity.ts'), { exports: identity });
    const authSession = {};
    vm.runInNewContext(compile('lib/auth-session.ts'), { exports: authSession, URL, URLSearchParams });
    const source = {};
    vm.runInNewContext(compile('lib/identity-source.ts'), {
        exports: source,
        process: { env: { NODE_ENV: env, ...supabase.env } },
        window,
        require(id) {
            if (id === './identity') return identity;
            if (id === './auth-session') return authSession;
            if (id === './supabase-client' && supabase.client !== undefined) return { getSupabaseClient: () => supabase.client };
            throw new Error(`Unexpected import: ${id}`);
        },
    });
    return { identity, source };
}
function sourceFiles(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory()) return sourceFiles(file);
        return /\.(ts|tsx)$/.test(entry.name) ? [file] : [];
    });
}
const stripComments = text => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\s\/\/ .*$/gm, '');

test('the active identity is unresolved until set, and reading it early fails loudly', () => {
    const { active } = freshActive();
    assert.throws(() => active.getActiveIdentity(), /not resolved/);
    assert.equal(active.activeIdentityOrNull(), null);
    active.setActiveIdentity(guest);
    assert.deepEqual(plain(active.getActiveIdentity()), guest);
});

test('setActiveIdentity accepts only valid identities, repeats safely, and refuses a change without a reload', () => {
    const { active } = freshActive();
    for (const bad of [null, undefined, 'guest', {}, { kind: 'user', userId: 'x' }, { kind: 'user', userId: A.toUpperCase() }]) {
        assert.throws(() => active.setActiveIdentity(bad), /Invalid storage identity/, JSON.stringify(bad));
    }
    assert.equal(active.activeIdentityOrNull(), null, 'a refused value leaves the identity unresolved');
    active.setActiveIdentity(user(A));
    active.setActiveIdentity(user(A)); // Strict Mode runs effects twice: the same identity is fine
    assert.throws(() => active.setActiveIdentity(user(B)), /without reloading/);
    assert.throws(() => active.setActiveIdentity(guest), /without reloading/);
    assert.deepEqual(plain(active.getActiveIdentity()), user(A), 'a refused change keeps the old identity');
    const held = active.getActiveIdentity();
    assert.equal(Object.isFrozen(held), true);
});

test('the stored identity is a copy, not the caller object', () => {
    const { active } = freshActive();
    const input = { kind: 'user', userId: A };
    active.setActiveIdentity(input);
    input.userId = B;
    assert.equal(active.getActiveIdentity().userId, A);
});

test('identityDiffersFromActive is true for anything that is not exactly the active identity', () => {
    const { active } = freshActive();
    assert.equal(active.identityDiffersFromActive(guest), true, 'nothing resolved yet');
    active.setActiveIdentity(user(A));
    assert.equal(active.identityDiffersFromActive(user(A)), false);
    assert.equal(active.identityDiffersFromActive(user(B)), true);
    assert.equal(active.identityDiffersFromActive(guest), true);
    assert.equal(active.identityDiffersFromActive({ kind: 'user', userId: 'x' }), true);
    assert.equal(active.identityDiffersFromActive(null), true);
});

test('sameIdentity compares kind and user ID, and never treats a broken value as equal', () => {
    const { identity } = freshActive();
    assert.equal(identity.sameIdentity(guest, { kind: 'guest' }), true);
    assert.equal(identity.sameIdentity(user(A), user(A)), true);
    assert.equal(identity.sameIdentity(user(A), user(B)), false);
    assert.equal(identity.sameIdentity(user(A), guest), false);
    assert.equal(identity.sameIdentity({ kind: 'user', userId: 'x' }, { kind: 'user', userId: 'x' }), false);
    assert.equal(identity.sameIdentity(null, null), false);
});

test('a development hint becomes guest, a canonical user, or an error, never a silent guest', () => {
    const { source } = freshSource();
    assert.deepEqual(plain(source.identityFromHint(null)), guest);
    assert.deepEqual(plain(source.identityFromHint(A)), user(A));
    assert.deepEqual(plain(source.identityFromHint(A.toUpperCase())), user(A));
    for (const bad of ['', ' ', 'guest', 'x', `${A}:x`, '../x']) {
        assert.throws(() => source.identityFromHint(bad), /Invalid development identity/, JSON.stringify(bad));
    }
});

test('in development the identity comes from the hint key; in production the hint is ignored and never read', async () => {
    const reads = [];
    const window = { localStorage: { getItem(key) { reads.push(key); return A; } } };
    const dev = freshSource({ env: 'development', window });
    assert.deepEqual(plain(await dev.source.resolveIdentity()), user(A));
    assert.deepEqual(reads, [dev.source.DEV_IDENTITY_KEY]);
    assert.ok(!dev.source.DEV_IDENTITY_KEY.startsWith('ju-study-hub:'), 'the hint key must not look like an app data key to the Stage 1 capture');
    reads.length = 0;
    const prod = freshSource({ env: 'production', window });
    assert.deepEqual(plain(await prod.source.resolveIdentity()), guest);
    assert.deepEqual(reads, [], 'production never reads the hint');
});

test('identity change notifications fire for the hint key and for a cleared storage only, and unsubscribe cleanly', () => {
    const listeners = new Map();
    const window = {
        addEventListener(name, listener) { listeners.set(name, listener); },
        removeEventListener(name, listener) { if (listeners.get(name) === listener) listeners.delete(name); },
    };
    const { source } = freshSource({ env: 'development', window });
    let calls = 0;
    const stop = source.subscribeIdentityChange(() => { calls++; });
    const listener = listeners.get('storage');
    assert.equal(typeof listener, 'function');
    listener({ key: 'ju-study-hub:bookmarks:v1' });
    listener({ key: `ju-study-hub-account:${A}:x` });
    assert.equal(calls, 0);
    listener({ key: source.DEV_IDENTITY_KEY });
    listener({ key: null });
    assert.equal(calls, 2);
    stop();
    assert.equal(listeners.has('storage'), false);

    const added = [];
    const { source: prod } = freshSource({ env: 'production', window: { addEventListener() { added.push('x'); } } });
    prod.subscribeIdentityChange(() => {})();
    assert.deepEqual(added, [], 'production registers no listener');
});

test('only the storage adapter, the Stage 1 capture and the identity source touch localStorage', () => {
    const allowed = new Set(['lib/storage.ts', 'lib/import-staging-idb.ts', 'lib/identity-source.ts'].map(file => path.normalize(file)));
    const users = ['app', 'components', 'hooks', 'lib', 'data']
        .flatMap(sourceFiles)
        .filter(file => /\blocalStorage\b/.test(stripComments(fs.readFileSync(file, 'utf8'))))
        .map(file => path.normalize(file));
    const unexpected = users.filter(file => !allowed.has(file));
    assert.deepEqual(unexpected, [], 'reading or writing localStorage directly bypasses the per-identity namespace');
    assert.ok(users.includes(path.normalize('lib/storage.ts')));
});

test('the four storage listeners compare through the active identity, not against a raw key', () => {
    const files = ['components/BookmarkedQuestions.tsx', 'components/ExamApp.tsx', 'components/LevelProgress.tsx', 'components/QuizRunner.tsx'];
    for (const file of files) {
        const text = fs.readFileSync(file, 'utf8');
        const handlers = [...text.matchAll(/const onStorage = \(event: StorageEvent\) => \{([\s\S]*?)\n\s*\};/g)].map(match => match[1]);
        assert.ok(handlers.length >= 1, `${file} has a storage listener`);
        for (const body of handlers) {
            assert.match(body, /matchesStorageEvent\(getActiveIdentity\(\), event\.key, /, file);
            assert.doesNotMatch(body, /event\.key\s*[!=]==/, `${file} must not compare event.key to a raw key`);
        }
    }
});
