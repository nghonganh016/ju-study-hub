import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const compile = file => ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const lazy = {};
vm.runInNewContext(compile('lib/lazy-resource.ts'), { exports: lazy });

test('a lazy resource loads once, shares concurrent callers and keeps the value', async () => {
    let calls = 0;
    const resource = lazy.createLazyResource(async () => { calls++; return { bank: 1 }; });
    assert.equal(resource.peek(), undefined);
    const [a, b] = await Promise.all([resource.load(), resource.load()]);
    assert.equal(a, b);
    assert.equal(await resource.load(), a);
    assert.equal(resource.peek(), a);
    assert.equal(calls, 1);
});

test('a failed load is not cached, so a retry can succeed', async () => {
    let calls = 0;
    const resource = lazy.createLazyResource(async () => {
        calls++;
        if (calls === 1) throw new Error('offline');
        return 'bank';
    });
    await assert.rejects(resource.load(), /offline/);
    assert.equal(resource.peek(), undefined);
    assert.equal(await resource.load(), 'bank');
    assert.equal(calls, 2);
});

test('route pages never import the question bank; only LazyCatalog does, through import()', () => {
    const pages = ['app/review/page.tsx', 'app/bookmarks/page.tsx', 'app/bookmarks/practice/page.tsx',
        'app/exam/page.tsx', 'app/exam/attempt/page.tsx'];
    for (const page of pages) {
        const source = fs.readFileSync(page, 'utf8');
        assert.ok(!/data\/(catalog|exam-catalog|subjects|blockchain|database)/.test(source), `${page} must not import the bank`);
        assert.ok(source.includes('@/components/LazyCatalog'), page);
    }
    const gate = fs.readFileSync('components/LazyCatalog.tsx', 'utf8');
    assert.ok(/import\("@\/data\/catalog"\)/.test(gate) && /import\("@\/data\/exam-catalog"\)/.test(gate));
    assert.ok(!/^import .*from "@\/data\//m.test(gate), 'LazyCatalog must load data with import(), not static imports');
    for (const file of fs.readdirSync('components').filter(name => name.endsWith('.tsx'))) {
        if (file === 'LazyCatalog.tsx') continue;
        assert.ok(!/from "@\/data\/(catalog|exam-catalog)"/.test(fs.readFileSync(`components/${file}`, 'utf8')), file);
    }
});
