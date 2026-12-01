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

const identity = {};
vm.runInNewContext(compile('lib/identity.ts'), { exports: identity });
const scoped = {};
vm.runInNewContext(compile('lib/scoped-storage.ts'), {
    exports: scoped,
    require(id) {
        if (id === './identity') return identity;
        throw new Error(`Unexpected import: ${id}`);
    },
});
const capture = {};
vm.runInNewContext(compile('lib/import-staging-capture.ts'), { exports: capture });

const A = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';
const B = 'b1ffcd00-8d1c-4f09-ac7e-7cc0ce491b22';
const guest = { kind: 'guest' };
const user = userId => ({ kind: 'user', userId });
const ACCOUNT_PREFIX = 'ju-study-hub-account:';

function fakeBase() {
    const data = new Map();
    const calls = [];
    return {
        data, calls,
        getItem(key) { calls.push(['get', key]); return data.has(key) ? data.get(key) : null; },
        setItem(key, value) { calls.push(['set', key, value]); data.set(key, value); },
        removeItem(key) { calls.push(['remove', key]); data.delete(key); },
    };
}
function sourceFiles(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory()) return sourceFiles(file);
        return /\.(ts|tsx)$/.test(entry.name) ? [file] : [];
    });
}
// Every real guest key the app uses: the fixed raw keys, a quiz-progress key, and each
// "ju-study-hub:" string literal found in the source.
function realGuestKeys() {
    const keys = new Set([...capture.FIXED_RAW_KEYS, `${capture.QUIZ_PROGRESS_PREFIX}database:session-9`]);
    for (const file of ['lib', 'components', 'hooks', 'app'].flatMap(sourceFiles)) {
        for (const match of fs.readFileSync(file, 'utf8').matchAll(/"(ju-study-hub:[^"`$]+)"/g)) keys.add(match[1]);
    }
    return [...keys].sort();
}

test('the guest namespace forwards every real key and value to storage unchanged', () => {
    const keys = realGuestKeys();
    assert.ok(keys.length >= 9, 'the key scan found the known keys');
    const base = fakeBase();
    const store = scoped.scopedStorage(base, () => guest);
    const values = ['{"version":1}', '{invalid JSON', '', 'tiếng Việt ✓ \u0000 \n', 'x'.repeat(5000)];
    keys.forEach((key, index) => {
        const value = values[index % values.length];
        store.setItem(key, value);
        assert.equal(base.data.get(key), value, key);
        assert.equal(store.getItem(key), value, key);
    });
    keys.forEach(key => { store.removeItem(key); assert.equal(base.data.has(key), false, key); });
    // Only the logical keys ever reached the storage: no prefix, no suffix, no extra calls.
    assert.deepEqual(plain(base.calls.map(call => call[1])), [...keys.flatMap(key => [key, key]), ...keys]);
    assert.equal(store.getItem('never-written'), null);
});

test('no existing key uses the account prefix, and only lib/identity.ts names it', () => {
    for (const key of realGuestKeys()) assert.ok(!key.startsWith(ACCOUNT_PREFIX), key);
    const offenders = ['lib', 'components', 'hooks', 'app']
        .flatMap(sourceFiles)
        .filter(file => path.normalize(file) !== path.normalize('lib/identity.ts'))
        .filter(file => fs.readFileSync(file, 'utf8').includes('ju-study-hub-account'));
    assert.deepEqual(offenders, []);
    assert.equal(identity.ACCOUNT_KEY_PREFIX, ACCOUNT_PREFIX);
});

test('account keys never start with the guest prefix, so the Stage 1 raw capture ignores them', () => {
    const base = fakeBase();
    const guestStore = scoped.scopedStorage(base, () => guest);
    guestStore.setItem('ju-study-hub:bookmarks:v1', '{"version":1,"items":[]}');
    guestStore.setItem('ju-study-hub:quiz-progress:database:session-9', '{"version":1}');
    for (const id of [A, B]) {
        const store = scoped.scopedStorage(base, () => user(id));
        for (const key of ['ju-study-hub:bookmarks:v1', 'ju-study-hub:quiz-progress:database:session-9',
            'ju-study-hub:exam-attempt:v1']) store.setItem(key, `{"owner":"${id}"}`);
    }
    const physicalKeys = [...base.data.keys()];
    assert.equal(physicalKeys.length, 2 + 3 + 3);
    for (const key of physicalKeys) {
        if (key.startsWith(ACCOUNT_PREFIX)) assert.ok(!key.startsWith('ju-study-hub:'), key);
    }
    const reader = {
        get length() { return physicalKeys.length; },
        key: index => physicalKeys[index] ?? null,
        getItem: key => base.data.get(key) ?? null,
    };
    const pass = capture.readRawSource(reader);
    assert.equal(pass.inventoryStatus, 'complete');
    assert.deepEqual(plain(pass.unrecognizedAppKeys), []);
    const present = pass.entries.filter(entry => entry.state === 'present');
    assert.deepEqual(plain(present.map(entry => entry.key)).sort(),
        ['ju-study-hub:bookmarks:v1', 'ju-study-hub:quiz-progress:database:session-9']);
    assert.ok(present.every(entry => !entry.raw.includes('"owner"')), 'no account data is captured as guest data');
});

test('guest and each account are completely isolated, including removal', () => {
    const base = fakeBase();
    const stores = { guest: guest, a: user(A), b: user(B) };
    const key = 'ju-study-hub:bookmarks:v1';
    const handle = name => scoped.scopedStorage(base, () => stores[name]);
    handle('a').setItem(key, 'from A');
    assert.equal(handle('b').getItem(key), null);
    assert.equal(handle('guest').getItem(key), null);
    handle('b').setItem(key, 'from B');
    handle('guest').setItem(key, 'from guest');
    assert.deepEqual(['a', 'b', 'guest'].map(name => handle(name).getItem(key)), ['from A', 'from B', 'from guest']);
    assert.equal(base.data.size, 3);
    handle('b').removeItem(key);
    assert.deepEqual(['a', 'b', 'guest'].map(name => handle(name).getItem(key)), ['from A', null, 'from guest']);
    handle('guest').removeItem(key);
    assert.equal(handle('a').getItem(key), 'from A');
    assert.equal(base.data.size, 1);
});

test('the identity is read at call time: switching never mixes data and never deletes the other side', () => {
    const base = fakeBase();
    let current = user(A);
    const store = scoped.scopedStorage(base, () => current);
    const key = 'ju-study-hub:mistakes:v1';
    store.setItem(key, 'A pending');
    current = user(B);
    assert.equal(store.getItem(key), null);
    store.setItem(key, 'B pending');
    current = guest;
    assert.equal(store.getItem(key), null);
    current = user(A);
    assert.equal(store.getItem(key), 'A pending');
    assert.equal(base.data.size, 2);
});

test('an invalid or tampered identity throws before storage is touched, never falling back to guest', () => {
    const bad = [null, undefined, 'guest', 0, {}, { kind: 'user' }, { kind: 'user', userId: '' },
        { kind: 'user', userId: '../../x' }, { kind: 'user', userId: A.toUpperCase() },
        { kind: 'user', userId: `${A}:extra` }, { kind: 'user', userId: ` ${A}` }, { kind: 'user', userId: 123 },
        { kind: 'guest', userId: A }, { kind: 'admin' }, { kind: 'user', userId: A, extra: true }];
    for (const value of bad) {
        const base = fakeBase();
        const store = scoped.scopedStorage(base, () => value);
        assert.throws(() => store.getItem('k'), /Invalid storage identity/, JSON.stringify(value));
        assert.throws(() => store.setItem('k', 'v'), /Invalid storage identity/, JSON.stringify(value));
        assert.throws(() => store.removeItem('k'), /Invalid storage identity/, JSON.stringify(value));
        assert.deepEqual(base.calls, [], JSON.stringify(value));
        assert.equal(identity.isValidIdentity(value), false, JSON.stringify(value));
    }
    assert.equal(identity.isValidIdentity(guest), true);
    assert.equal(identity.isValidIdentity(user(A)), true);
});

test('a key under the reserved account prefix, or a non-string key, is refused for every identity', () => {
    const refused = /reserved account prefix|must be a string/;
    for (const current of [guest, user(A)]) {
        const base = fakeBase();
        const store = scoped.scopedStorage(base, () => current);
        for (const key of [`${ACCOUNT_PREFIX}${B}:ju-study-hub:bookmarks:v1`, `${ACCOUNT_PREFIX}x`, ACCOUNT_PREFIX, 42, null, undefined]) {
            assert.throws(() => store.getItem(key), refused);
            assert.throws(() => store.setItem(key, 'v'), refused);
            assert.throws(() => store.removeItem(key), refused);
        }
        assert.deepEqual(base.calls, []);
    }
});

test('errors from the underlying storage reach the caller unchanged', () => {
    const blocked = new Error('blocked');
    const base = {
        getItem() { throw blocked; }, setItem() { throw blocked; }, removeItem() { throw blocked; },
    };
    for (const current of [guest, user(A)]) {
        const store = scoped.scopedStorage(base, () => current);
        for (const action of [() => store.getItem('k'), () => store.setItem('k', 'v'), () => store.removeItem('k')]) {
            try { action(); assert.fail('expected a throw'); } catch (error) { assert.strictEqual(error, blocked); }
        }
    }
});

test('a user ID is accepted only as a canonical UUID, lower-cased on the way in', () => {
    assert.deepEqual(plain(identity.identityFromUserId(A)), { kind: 'user', userId: A });
    assert.deepEqual(plain(identity.identityFromUserId(A.toUpperCase())), { kind: 'user', userId: A });
    for (const value of ['', ' ', ` ${A}`, `${A} `, 'not-a-uuid', `${A}:x`, `${A}0`, A.slice(1), 5, null, undefined, {}, [A]]) {
        assert.equal(identity.identityFromUserId(value), null, String(value));
    }
    assert.deepEqual(plain(identity.GUEST), { kind: 'guest' });
});

test('account keys round-trip, and storage events map back to the logical key of the right owner only', () => {
    const logicalKeys = ['ju-study-hub:bookmarks:v1', 'ju-study-hub:quiz-progress:blockchain:chapter-1', 'a:b:c', 'ký tự ✓', 'x'];
    for (const logical of logicalKeys) {
        const physical = identity.physicalKey(user(A), logical);
        assert.ok(physical.startsWith(`${ACCOUNT_PREFIX}${A}:`));
        assert.deepEqual(plain(identity.parseAccountKey(physical)), { userId: A, logicalKey: logical });
        assert.equal(identity.logicalKeyOf(user(A), physical), logical);
        assert.equal(identity.logicalKeyOf(user(B), physical), null, 'another user cannot claim this key');
        assert.equal(identity.logicalKeyOf(guest, physical), null, 'guest cannot claim an account key');
        assert.equal(identity.physicalKey(guest, logical), logical);
        assert.equal(identity.logicalKeyOf(guest, logical), logical);
        assert.equal(identity.logicalKeyOf(user(A), logical), null, 'a user does not see guest keys');
    }
    assert.equal(identity.parseAccountKey('ju-study-hub:bookmarks:v1'), null);
    assert.equal(identity.parseAccountKey(`${ACCOUNT_PREFIX}not-a-uuid:key`), null);
    assert.equal(identity.parseAccountKey(`${ACCOUNT_PREFIX}${A}`), null);

    const key = 'ju-study-hub:bookmarks:v1';
    const own = identity.physicalKey(user(A), key);
    const other = identity.physicalKey(user(B), key);
    assert.equal(identity.matchesStorageEvent(user(A), own, key), true);
    assert.equal(identity.matchesStorageEvent(user(A), other, key), false);
    assert.equal(identity.matchesStorageEvent(user(A), key, key), false);
    assert.equal(identity.matchesStorageEvent(user(A), identity.physicalKey(user(A), 'other'), key), false);
    assert.equal(identity.matchesStorageEvent(guest, key, key), true);
    assert.equal(identity.matchesStorageEvent(guest, own, key), false);
    // localStorage.clear() reports a null key; callers refresh for every identity.
    assert.equal(identity.matchesStorageEvent(guest, null, key), true);
    assert.equal(identity.matchesStorageEvent(user(A), null, key), true);
    // A broken identity must not look like a match.
    assert.equal(identity.matchesStorageEvent({ kind: 'user', userId: 'x' }, own, key), false);
});
