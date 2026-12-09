import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const compile = file => ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

// Loads lib/<name>.ts in a fresh vm context. Relative imports ("./x") load the sibling lib
// module in the same context family; anything else must come from `modules`.
export function loadLib(name, { window, process: proc, modules = {} } = {}) {
    const cache = {};
    const load = file => {
        if (!cache[file]) {
            const exports = {};
            cache[file] = exports;
            vm.runInNewContext(compile(`lib/${file}.ts`), {
                exports, window, process: proc, atob: globalThis.atob, URL, URLSearchParams,
                require(id) {
                    if (id in modules) return modules[id];
                    if (id.startsWith('./')) return load(id.slice(2));
                    throw new Error(`Unexpected import: ${id}`);
                },
            });
        }
        return cache[file];
    };
    return load(name);
}
