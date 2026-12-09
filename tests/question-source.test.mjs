import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { test } from 'node:test';
import ts from 'typescript';
import { loadLib } from './helpers/load-lib.mjs';

const { isLinkSource } = loadLib('question-source');

const cache = new Map();
function load(file) {
    file = path.resolve(file);
    if (cache.has(file)) return cache.get(file);
    const exports = {};
    cache.set(file, exports);
    const localRequire = id => {
        const base = id.startsWith('@/') ? path.resolve(id.slice(2)) : path.resolve(path.dirname(file), id);
        const target = [base + '.ts', path.join(base, 'index.ts')].find(fs.existsSync);
        assert.ok(target, `Cannot resolve ${id}`);
        return load(target);
    };
    const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    vm.runInNewContext(code, { exports, require: localRequire }, { filename: file });
    return exports;
}

test('isLinkSource only accepts http(s) URLs and absolute paths', () => {
    assert.equal(isLinkSource('https://bitcoin.org/bitcoin.pdf'), true);
    assert.equal(isLinkSource('http://example.com'), true);
    assert.equal(isLinkSource('/references/session-4-slides.pdf#page=5'), true);
    assert.equal(isLinkSource('Session 1, slide 6'), false);
    assert.equal(isLinkSource('Lab 7, page 2'), false);
    assert.equal(isLinkSource('references/x.pdf'), false);
    assert.equal(isLinkSource('//evil.example/x'), false);
    assert.equal(isLinkSource('javascript:alert(1)'), false);
});

test('quiz and exam render source through isLinkSource, not as a raw href', () => {
    for (const file of ['components/QuizQuestion.tsx', 'components/ExamApp.tsx']) {
        const code = fs.readFileSync(file, 'utf8');
        assert.match(code, /isLinkSource\(/, file);
    }
});

test('every source link in the bank resolves to an existing file or a web URL', () => {
    const { subjects } = load('data/subjects.ts');
    let links = 0;
    for (const [subjectId, subject] of Object.entries(subjects)) {
        for (const chapter of subject.chapters) {
            for (const question of chapter.questions) {
                const { source } = question;
                if (!source) continue;
                const where = `${subjectId}/${chapter.id}/${question.id}: ${source}`;
                if (!isLinkSource(source)) {
                    // Plain citation: shown as text. Guard against a path-like value that
                    // was meant to be a link but lost its leading slash.
                    assert.doesNotMatch(source, /\.pdf|^references\//i, where);
                    continue;
                }
                links += 1;
                if (source.startsWith('/')) {
                    const file = path.join('public', decodeURIComponent(source.split('#')[0]));
                    assert.ok(fs.existsSync(file), `missing ${file} for ${where}`);
                    const page = source.match(/#page=(\d+)$/);
                    if (source.includes('#')) assert.ok(page && Number(page[1]) >= 1, where);
                }
            }
        }
    }
    assert.ok(links > 0);
});

// Counts page objects, including those packed in compressed object streams.
function pdfPageCount(file) {
    const data = fs.readFileSync(file);
    const blobs = [data];
    const text = data.toString('latin1');
    for (const match of text.matchAll(/stream\r?\n/g)) {
        const start = match.index + match[0].length;
        const end = text.indexOf('endstream', start);
        try { blobs.push(zlib.inflateSync(data.subarray(start, end))); } catch { /* not Flate */ }
    }
    return blobs.reduce((n, b) => n + (b.toString('latin1').match(/\/Type\s*\/Page(?![s\w])/g) ?? []).length, 0);
}

for (const [n, questions, pages] of [[1, 46, 41], [2, 61, 48], [3, 88, 48]]) {
    test(`Blockchain Session ${n} links open a page inside its slide PDF`, () => {
        const { subjects } = load('data/subjects.ts');
        const pdf = `public/references/blockchain-session-${n}-slides.pdf`;
        assert.equal(pdfPageCount(pdf), pages);
        const chapter = subjects.blockchain.chapters.find(c => c.id === `session-${n}`);
        assert.equal(chapter.questions.length, questions);
        const pattern = new RegExp(`^/references/blockchain-session-${n}-slides\\.pdf#page=(\\d+)$`);
        for (const q of chapter.questions) {
            const match = q.source.match(pattern);
            assert.ok(match, `${q.id}: ${q.source}`);
            assert.ok(Number(match[1]) >= 1 && Number(match[1]) <= pages, q.id);
        }
    });
}

for (const [n, questions, expected] of [[5, 72, { slides: 46, worksheet: 6 }], [6, 87, { slides: 48, worksheet: 3 }], [7, 71, { slides: 43, worksheet: 4 }], [8, 80, { slides: 42, worksheet: 4 }], [9, 71, { slides: 45, worksheet: 7 }], [10, 74, { slides: 47, worksheet: 5 }], [11, 70, { slides: 47, worksheet: 6 }], [12, 72, { slides: 46, worksheet: 5 }], [13, 64, { slides: 46, worksheet: 6 }]]) {
    test(`Blockchain Session ${n} links open a page inside its slide or worksheet PDF`, () => {
        const { subjects } = load('data/subjects.ts');
        const pages = {
            slides: pdfPageCount(`public/references/blockchain-session-${n}-slides.pdf`),
            worksheet: pdfPageCount(`public/references/blockchain-session-${n}-worksheet.pdf`),
        };
        assert.deepEqual(pages, expected);
        const chapter = subjects.blockchain.chapters.find(c => c.id === `session-${n}`);
        assert.equal(chapter.questions.length, questions);
        const pattern = new RegExp(`^/references/blockchain-session-${n}-(slides|worksheet)\\.pdf#page=(\\d+)$`);
        for (const q of chapter.questions) {
            const match = q.source.match(pattern);
            assert.ok(match, `${q.id}: ${q.source}`);
            assert.ok(Number(match[2]) >= 1 && Number(match[2]) <= pages[match[1]], q.id);
        }
    });
}
