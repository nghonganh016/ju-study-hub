import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadStorageModules } from './helpers/load-storage.mjs';

const A = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

function browser() {
    const data = new Map();
    const calls = [];
    let blocked = false;
    let full = false;
    const window = { localStorage: {
        getItem(key) { calls.push(['get', key]); if (blocked) throw Error('blocked'); return data.get(key) ?? null; },
        setItem(key, value) { calls.push(['set', key]); if (blocked) throw Error('blocked'); if (full) throw Error('quota'); data.set(key, value); },
        removeItem(key) { calls.push(['remove', key]); if (blocked) throw Error('blocked'); data.delete(key); },
    } };
    return { window, data, calls, block(value) { blocked = value; }, full(value) { full = value; } };
}

function setup(options) {
    const fixture = browser();
    const modules = loadStorageModules(fixture.window, options);
    return { ...fixture, store: modules.storage.localStudyStorage, modules };
}

test('adapter reads missing keys and preserves exact strings through write and removal', () => {
    const { store } = setup();
    assert.equal(store.getItem('missing'), null);
    store.setItem('key', '{invalid JSON');
    assert.equal(store.getItem('key'), '{invalid JSON');
    store.removeItem('key');
    assert.equal(store.getItem('key'), null);
});

test('adapter propagates blocked and quota failures so callers can retain pending data', () => {
    const fixture = setup();
    fixture.store.setItem('key', 'old');
    fixture.block(true);
    assert.throws(() => fixture.store.getItem('key'), /blocked/);
    assert.throws(() => fixture.store.setItem('key', 'new'), /blocked/);
    assert.throws(() => fixture.store.removeItem('key'), /blocked/);
    fixture.block(false);
    fixture.full(true);
    assert.throws(() => fixture.store.setItem('key', 'new'), /quota/);
    assert.equal(fixture.store.getItem('key'), 'old');
});

test('importing adapter during server rendering does not access window', () => {
    const { storage } = loadStorageModules(undefined, { identity: null });
    assert.equal(typeof storage.localStudyStorage.getItem, 'function');
});

test('the guest identity reads and writes the exact keys the app has always used', () => {
    const fixture = setup();
    fixture.store.setItem('ju-study-hub:bookmarks:v1', '{"version":1,"items":[]}');
    assert.deepEqual([...fixture.data.keys()], ['ju-study-hub:bookmarks:v1']);
    assert.equal(fixture.data.get('ju-study-hub:bookmarks:v1'), '{"version":1,"items":[]}');
});

test('before the identity is resolved every access throws and the browser storage is never touched', () => {
    const fixture = setup({ identity: null });
    assert.throws(() => fixture.store.getItem('k'), /not resolved/);
    assert.throws(() => fixture.store.setItem('k', 'v'), /not resolved/);
    assert.throws(() => fixture.store.removeItem('k'), /not resolved/);
    assert.deepEqual(fixture.calls, [], 'an unresolved identity must not fall back to the guest');
    fixture.modules.activeIdentity.setActiveIdentity({ kind: 'guest' });
    fixture.store.setItem('k', 'v');
    assert.deepEqual(fixture.calls, [['set', 'k']]);
});

test('an account identity reads and writes only its own namespace and never sees guest data', () => {
    const fixture = setup({ identity: { kind: 'user', userId: A } });
    fixture.data.set('ju-study-hub:mistakes:v1', 'guest data');
    assert.equal(fixture.store.getItem('ju-study-hub:mistakes:v1'), null);
    fixture.store.setItem('ju-study-hub:mistakes:v1', 'account data');
    assert.equal(fixture.data.get('ju-study-hub:mistakes:v1'), 'guest data', 'the guest key is untouched');
    assert.equal(fixture.data.get(`ju-study-hub-account:${A}:ju-study-hub:mistakes:v1`), 'account data');
    fixture.store.removeItem('ju-study-hub:mistakes:v1');
    assert.equal(fixture.data.get('ju-study-hub:mistakes:v1'), 'guest data');
    assert.equal(fixture.data.has(`ju-study-hub-account:${A}:ju-study-hub:mistakes:v1`), false);
});

test('storage failures reach the caller unchanged for an account identity as well', () => {
    const fixture = setup({ identity: { kind: 'user', userId: A } });
    fixture.block(true);
    assert.throws(() => fixture.store.getItem('key'), /blocked/);
    assert.throws(() => fixture.store.setItem('key', 'v'), /blocked/);
    fixture.block(false);
    fixture.full(true);
    assert.throws(() => fixture.store.setItem('key', 'v'), /quota/);
});
