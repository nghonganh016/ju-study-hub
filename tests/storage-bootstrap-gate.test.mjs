import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const code = ts.transpileModule(fs.readFileSync('components/StorageBootstrapGate.tsx', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
}).outputText;

function deferred() {
    let resolve;
    let reject;
    const promise = new Promise((done, fail) => { resolve = done; reject = fail; });
    return { promise, resolve, reject };
}

const GUEST = { kind: 'guest' };
const USER = { kind: 'user', userId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11' };

function setup() {
    const slots = [];
    const effects = [];
    const calls = [];
    let index = 0;
    let nextCapture = deferred();
    let nextIdentity = Promise.resolve(GUEST);
    let setThrows = false;
    let activeIdentity = null;
    let reloads = 0;
    let unsubscribed = 0;
    const subscribers = [];
    const react = {
        useState(initial) {
            const slot = index++;
            if (!(slot in slots)) slots[slot] = { value: initial };
            return [slots[slot].value, (value) => {
                slots[slot].value = typeof value === 'function' ? value(slots[slot].value) : value;
            }];
        },
        useEffect(effect, deps) {
            const slot = index++;
            if (slots[slot] && JSON.stringify(slots[slot].deps) === JSON.stringify(deps)) return;
            slots[slot]?.cleanup?.();
            slots[slot] = { deps };
            effects.push(() => { slots[slot].cleanup = effect(); });
        },
    };
    const jsx = (type, props) => ({ type, props });
    const exports = {};
    vm.runInNewContext(code, {
        exports,
        window: { location: { reload() { reloads++; } } },
        require(id) {
            if (id === 'react') return react;
            if (id === 'react/jsx-runtime') return { jsx, jsxs: jsx, Fragment: 'fragment' };
            if (id === '@/lib/import-staging-idb') return { captureBrowserRaw() { calls.push('capture-start'); return nextCapture.promise; } };
            if (id === '@/lib/identity-source') {
                return {
                    resolveIdentity() { calls.push('identity-start'); return nextIdentity; },
                    subscribeIdentityChange(callback) { subscribers.push(callback); return () => { unsubscribed++; }; },
                };
            }
            if (id === '@/lib/active-identity') {
                return {
                    setActiveIdentity(value) {
                        calls.push('identity-set');
                        if (setThrows) throw new Error('changed without reloading');
                        activeIdentity = value;
                    },
                    identityDiffersFromActive(value) { return JSON.stringify(value) !== JSON.stringify(activeIdentity); },
                };
            }
            throw Error(`Unexpected import ${id}`);
        },
    });
    return {
        calls, subscribers,
        get reloads() { return reloads; },
        get unsubscribed() { return unsubscribed; },
        get activeIdentity() { return activeIdentity; },
        render(child = { type: 'consumer', props: {} }) {
            index = 0;
            const node = exports.default({ children: child });
            while (effects.length) effects.shift()();
            return node;
        },
        resolve(result) { nextCapture.resolve(result); },
        prepareNext() { nextCapture = deferred(); },
        holdIdentity() { const pending = deferred(); nextIdentity = pending.promise; return pending; },
        setIdentity(identity) { nextIdentity = Promise.resolve(identity); },
        failIdentity(error) { const failed = Promise.reject(error); failed.catch(() => {}); nextIdentity = failed; },
        throwOnSet(value = true) { setThrows = value; },
        cleanup() { for (const slot of slots) slot?.cleanup?.(); },
    };
}

const flush = async () => { for (let turn = 0; turn < 10; turn++) await Promise.resolve(); };
const CAPTURED = { status: 'captured', snapshot: {}, descriptor: {} };

test('root layout places every page behind the gate', () => {
    const layout = fs.readFileSync('app/layout.tsx', 'utf8');
    // The sign-in control is inside the gate too: it reads the identity of this page load.
    assert.match(layout, /<StorageBootstrapGate><AuthControl \/>\{children\}<\/StorageBootstrapGate>/);
});

test('consumer can mount only after capture commit, read-back and the identity are all settled', async () => {
    const fixture = setup();
    assert.equal(fixture.render().props.role, 'status');
    assert.deepEqual(fixture.calls, ['capture-start']);
    fixture.calls.push('commit', 'read-back');
    fixture.resolve(CAPTURED);
    await flush();
    assert.equal(fixture.render().props.children.type, 'consumer');
    fixture.calls.push('consumer-write');
    assert.deepEqual(fixture.calls, ['capture-start', 'commit', 'read-back', 'identity-start', 'identity-set', 'consumer-write']);
    assert.equal(fixture.calls.filter((event) => event === 'capture-start').length, 1);
    assert.deepEqual(fixture.activeIdentity, GUEST);
});

test('the identity is not even requested before the raw capture has succeeded', async () => {
    const fixture = setup();
    fixture.render();
    await flush();
    assert.deepEqual(fixture.calls, ['capture-start']);
    fixture.resolve({ status: 'quota-exceeded', errorName: 'QuotaExceededError' });
    await flush();
    assert.equal(fixture.render().props.role, 'alert');
    assert.deepEqual(fixture.calls, ['capture-start']);
});

test('children stay unmounted while the identity is still being resolved', async () => {
    const fixture = setup();
    const pending = fixture.holdIdentity();
    fixture.render();
    fixture.resolve(CAPTURED);
    await flush();
    assert.equal(fixture.render().props.role, 'status');
    assert.deepEqual(fixture.calls, ['capture-start', 'identity-start']);
    pending.resolve(USER);
    await flush();
    assert.equal(fixture.render().props.children.type, 'consumer');
    assert.deepEqual(fixture.activeIdentity, USER);
});

test('an identity that cannot be resolved or applied blocks the data and offers a retry', async () => {
    for (const break_ of ['resolve', 'apply']) {
        const fixture = setup();
        if (break_ === 'resolve') fixture.failIdentity(new Error('invalid development identity'));
        else fixture.throwOnSet();
        fixture.render();
        fixture.resolve(CAPTURED);
        await flush();
        const view = fixture.render();
        assert.equal(view.props.role, 'alert', break_);
        assert.notEqual(view.props.children?.type, 'consumer', break_);
        const button = view.props.children.at(-1);
        assert.equal(button.type, 'button', break_);
        // Retry runs the whole sequence again and opens the gate only once everything succeeds.
        fixture.prepareNext();
        fixture.setIdentity(GUEST);
        fixture.throwOnSet(false);
        button.props.onClick();
        assert.equal(fixture.render().props.role, 'status', break_);
        fixture.resolve(CAPTURED);
        await flush();
        assert.equal(fixture.render().props.children.type, 'consumer', break_);
        assert.equal(fixture.calls.filter((event) => event === 'capture-start').length, 2, break_);
    }
});

test('all capture failures keep children unmounted and retry awaits a new success', async () => {
    for (const result of [
        { status: 'source-changed', snapshot: {} },
        { status: 'source-incomplete', snapshot: { inventoryStatus: 'unsupported-key' } },
        { status: 'corrupt-snapshot', errorName: 'ChecksumMismatch' },
        { status: 'invalid-descriptor', errorName: 'InvalidDescriptor' },
        { status: 'storage-unavailable', errorName: 'SecurityError' },
        { status: 'quota-exceeded', errorName: 'QuotaExceededError' },
        { status: 'transaction-aborted', errorName: 'AbortError' },
    ]) {
        const fixture = setup();
        fixture.render();
        fixture.resolve(result);
        await flush();
        const errorView = fixture.render();
        assert.equal(errorView.props.role, 'alert', result.status);
        const button = errorView.props.children.at(-1);
        assert.equal(button.type, 'button');
        fixture.prepareNext();
        button.props.onClick();
        assert.equal(fixture.render().props.role, 'status');
        assert.equal(fixture.calls.length, 2);
        fixture.resolve({ status: 'reused', snapshot: {}, descriptor: {} });
        await flush();
        assert.equal(fixture.render().props.children.type, 'consumer');
    }
});

test('late results from a cancelled Strict Mode effect cannot open the gate or set an identity', async () => {
    const fixture = setup();
    fixture.render();
    fixture.cleanup();
    fixture.resolve(CAPTURED);
    await flush();
    assert.equal(fixture.render().props.role, 'status');
    assert.ok(!fixture.calls.includes('identity-set'));

    const late = setup();
    const pending = late.holdIdentity();
    late.render();
    late.resolve(CAPTURED);
    await flush();
    late.cleanup();
    pending.resolve(USER);
    await flush();
    assert.ok(!late.calls.includes('identity-set'), 'a cancelled effect never sets the identity');
    assert.equal(late.activeIdentity, null);
});

test('route child changes during capture remain blocked and do not restart capture', async () => {
    const fixture = setup();
    assert.equal(fixture.render({ type: 'read-route' }).props.role, 'status');
    assert.equal(fixture.render({ type: 'quiz-route' }).props.role, 'status');
    assert.deepEqual(fixture.calls, ['capture-start']);
    fixture.resolve({ status: 'reused', snapshot: {}, descriptor: {} });
    await flush();
    assert.equal(fixture.render({ type: 'quiz-route' }).props.children.type, 'quiz-route');
    assert.equal(fixture.render({ type: 'another-route' }).props.children.type, 'another-route');
    assert.deepEqual(fixture.calls, ['capture-start', 'identity-start', 'identity-set']);
});

test('no identity watching starts before the data opens, and it stops when the gate is torn down', async () => {
    const fixture = setup();
    fixture.render();
    assert.equal(fixture.subscribers.length, 0);
    fixture.resolve(CAPTURED);
    await flush();
    fixture.render();
    assert.equal(fixture.subscribers.length, 1);
    fixture.render();
    assert.equal(fixture.subscribers.length, 1, 'watching is registered once, not on every render');
    fixture.cleanup();
    assert.equal(fixture.unsubscribed, 1);
});

test('a changed identity reloads the page; the same one does not; a broken one reloads too', async () => {
    const fixture = setup();
    fixture.render();
    fixture.resolve(CAPTURED);
    await flush();
    fixture.render();
    const [notify] = fixture.subscribers;

    fixture.setIdentity(GUEST);
    notify();
    await flush();
    assert.equal(fixture.reloads, 0, 'same identity: nothing to do');

    fixture.setIdentity(USER);
    notify();
    await flush();
    assert.equal(fixture.reloads, 1, 'a different identity needs a fresh page');

    fixture.failIdentity(new Error('invalid development identity'));
    notify();
    await flush();
    assert.equal(fixture.reloads, 2, 'when in doubt the page reloads and lands on the blocked screen');
});

test('a late answer after the gate is torn down does not reload the page', async () => {
    const fixture = setup();
    fixture.render();
    fixture.resolve(CAPTURED);
    await flush();
    fixture.render();
    const [notify] = fixture.subscribers;
    const pending = fixture.holdIdentity();
    notify();
    fixture.cleanup();
    pending.resolve(USER);
    await flush();
    assert.equal(fixture.reloads, 0);
});
