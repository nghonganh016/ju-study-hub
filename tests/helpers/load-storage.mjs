import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const compile = file => ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

const GUEST = { kind: 'guest' };

// Loads lib/storage.ts together with the identity modules it now depends on, in a fresh
// vm context so module state (the active identity) never leaks between tests.
//   identity: the identity to set before returning (default guest); pass null to leave it unresolved.
export function loadStorageModules(window, { identity = GUEST } = {}) {
    const cache = {};
    const load = name => {
        if (!cache[name]) {
            const exports = {};
            cache[name] = exports;
            vm.runInNewContext(compile(`lib/${name}.ts`), {
                exports, window,
                require(id) {
                    if (id.startsWith('./')) return load(id.slice(2));
                    throw new Error(`Unexpected import: ${id}`);
                },
            });
        }
        return cache[name];
    };
    const storage = load('storage');
    const activeIdentity = load('active-identity');
    if (identity !== null) activeIdentity.setActiveIdentity(identity);
    return { storage, activeIdentity, identity: load('identity') };
}
