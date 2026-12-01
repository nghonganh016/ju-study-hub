import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { test } from 'node:test';
import { createRequire } from 'node:module';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const cache = new Map();
const notFoundError = new Error('404');
const Runner = () => null;
const Bookmarks = () => null;

// Run real data and page functions; replace only framework/UI boundaries.
function load(file) {
    file = path.resolve(file);
    if (cache.has(file)) return cache.get(file);
    const exports = {};
    cache.set(file, exports);
    const localRequire = id => {
        if (id === 'next/navigation') return { notFound() { throw notFoundError; } };
        if (id === 'next/link') return { default: props => React.createElement('a', props) };
        if (id.endsWith('.css')) return { default: {} };
        if (id === '@/components/QuizChapter') return { default: Runner };
        if (id === '@/components/LazyCatalog') return { LazyBookmarkedQuestions: Bookmarks };
        if (id.startsWith('@/') || id.startsWith('.')) {
            const base = id.startsWith('@/') ? path.resolve(id.slice(2)) : path.resolve(path.dirname(file), id);
            const target = [base + '.ts', base + '.tsx', path.join(base, 'index.ts')].find(fs.existsSync);
            assert.ok(target, `Cannot resolve ${id}`);
            return load(target);
        }
        return require(id);
    };
    const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
    }).outputText;
    vm.runInNewContext(code, { exports, require: localRequire }, { filename: file });
    return exports;
}

const { subjects, isValidSubject } = load('data/subjects.ts');
const subjectPage = load('app/subjects/[subjectId]/page.tsx').default;
const chapterPage = load('app/subjects/[subjectId]/[chapterId]/page.tsx').default;
const quizPage = load('app/quiz/[subjectId]/[chapterId]/page.tsx').default;
const bookmarksPage = load('app/bookmarks/page.tsx').default;
const page = (component, subjectId, chapterId, searchParams = {}) => component({
    params: Promise.resolve({ subjectId, chapterId }), searchParams: Promise.resolve(searchParams),
});
function findRunner(element) {
    if (!React.isValidElement(element)) return undefined;
    if (element.type === Runner) return element;
    return React.Children.toArray(element.props.children).map(findRunner).find(Boolean);
}

test('registry validates only own keys and reuses original chapter collections', () => {
    for (const subjectId of ['blockchain', 'database']) {
        assert.equal(isValidSubject(subjectId), true);
        assert.equal(subjects[subjectId].chapters, load(`data/${subjectId}/index.ts`).chapters);
        assert.ok(subjects[subjectId].description);
    }
    for (const id of ['', 'missing', 'constructor', 'toString', '__proto__', 'Blockchain']) {
        assert.equal(isValidSubject(id), false);
    }
    assert.deepEqual(Array.from(subjects.database.chapters, chapter => chapter.id), ['session-1', 'session-2', 'session-3', 'session-4', 'session-5', 'session-6', 'session-7', 'session-8', 'session-9', 'session-10', 'session-11', 'sample-midterm-test']);
});

test('homepage links to every subject and chapter cards open quizzes directly', async () => {
    const home = renderToStaticMarkup(load('app/page.tsx').default());
    assert.ok(home.includes('href="/bookmarks"'));
    assert.ok(home.includes('Ôn tập thông minh hơn với những câu đã lưu hoặc trả lời sai.'));
    for (const [subjectId, subject] of Object.entries(subjects)) {
        assert.ok(home.includes(`href="/subjects/${subjectId}"`));
        const html = renderToStaticMarkup(await page(subjectPage, subjectId));
        assert.ok(html.includes(subject.title));
        for (const chapter of subject.chapters) {
            assert.ok(html.includes(`href="/quiz/${subjectId}/${chapter.id}"`));
            assert.ok(!html.includes(`href="/subjects/${subjectId}/${chapter.id}"`));
            assert.ok(html.includes(`${chapter.questions.length} câu hỏi`));
        }
    }
});

test('bookmarks page defers the bank; its catalog holds only question identity, titles and prompts', () => {
    assert.equal(bookmarksPage().type, Bookmarks);
    const { bookmarkCatalog: catalog, subjectSections: sections } = load('data/catalog.ts');
    assert.equal(catalog.length, sections.reduce((count, subject) => count +
        subject.chapters.reduce((sum, chapter) => sum + subjects[subject.id].chapters.find(item => item.id === chapter.id).questions.length, 0), 0));
    for (const item of catalog) {
        assert.deepEqual(Object.keys(item).sort(), ['chapterId', 'chapterTitle', 'prompt', 'questionId', 'subjectId', 'subjectTitle']);
        assert.equal(typeof item.prompt, 'string');
        assert.equal(item.prompt, subjects[item.subjectId].chapters.find(chapter => chapter.id === item.chapterId)
            .questions.find(question => question.id === item.questionId).prompt);
    }
});

test('every chapter routes to its own quiz and passes unchanged questions and IDs', async () => {
    for (const [subjectId, subject] of Object.entries(subjects)) {
        for (const chapter of subject.chapters) {
            const html = renderToStaticMarkup(await page(chapterPage, subjectId, chapter.id));
            assert.ok(html.includes(`href="/quiz/${subjectId}/${chapter.id}"`));
            assert.ok(html.includes(`href="/subjects/${subjectId}"`));
            const tree = await page(quizPage, subjectId, chapter.id);
            const runner = findRunner(tree);
            assert.ok(runner);
            assert.equal(runner.props.subjectId, subjectId);
            assert.equal(runner.props.chapterId, chapter.id);
            assert.equal(runner.props.questions, chapter.questions);
            // The key remounts the quiz (and its progress state) when the chapter changes.
            assert.equal(runner.key, `${subjectId}:${chapter.id}`);
        }
    }
});

test('quiz route is prerendered for every chapter and never reads searchParams', () => {
    const route = load('app/quiz/[subjectId]/[chapterId]/page.tsx');
    const plain = value => JSON.parse(JSON.stringify(value));
    assert.deepEqual(plain(route.generateStaticParams()), Object.entries(subjects).flatMap(([subjectId, subject]) =>
        subject.chapters.map(chapter => ({ subjectId, chapterId: chapter.id }))));
    assert.equal(route.dynamicParams, false);
    // Reading searchParams here would make Next render the page on every request.
    const source = fs.readFileSync('app/quiz/[subjectId]/[chapterId]/page.tsx', 'utf8');
    assert.ok(!/searchParams/.test(source.replace(/\/\/.*$/gm, '')), 'quiz page must not read searchParams');
    const chapter = fs.readFileSync('components/QuizChapter.tsx', 'utf8');
    assert.ok(chapter.includes('useSearchParams') && chapter.includes('<Suspense'));
});

test('invalid subjects and chapters call notFound, including chapters from another subject', async () => {
    for (const id of ['missing', 'constructor', '__proto__']) {
        for (const component of [subjectPage, chapterPage, quizPage]) {
            await assert.rejects(page(component, id, 'chapter-1'), error => error === notFoundError);
        }
    }
    for (const [subjectId, chapterId] of [['database', 'chapter-1'], ['database', 'chapter-2'], ['blockchain', 'chapter-2'], ['database', 'missing']]) {
        for (const component of [chapterPage, quizPage]) {
            await assert.rejects(page(component, subjectId, chapterId), error => error === notFoundError);
        }
    }
});

test('empty chapters show a safe message and the selected subject back link', async () => {
    const chapter = { id: 'empty-test', title: 'Empty', description: '', revision: 1, questions: [] };
    subjects.database.chapters.push(chapter);
    try {
        const tree = await page(quizPage, 'database', chapter.id);
        assert.equal(findRunner(tree), undefined);
        const html = renderToStaticMarkup(tree);
        assert.ok(html.includes('Chapter này chưa có câu hỏi.'));
        assert.ok(html.includes('href="/subjects/database"'));
    } finally {
        subjects.database.chapters.pop();
    }
});

test('shared catalog derives every view from the registry without changing IDs or content', () => {
    const { subjectSections, reviewCatalog, bookmarkCatalog } = load('data/catalog.ts');
    const { examSections, examCatalog } = load('data/exam-catalog.ts');
    const refs = Object.entries(subjects).flatMap(([subjectId, subject]) => subject.chapters
        .flatMap(chapter => chapter.questions.map(question => [subjectId, chapter.id, question.id])));
    const plain = value => JSON.parse(JSON.stringify(value));
    assert.deepEqual(plain(subjectSections.map(section => section.id)), plain(Object.keys(subjects)));
    for (const section of subjectSections) {
        assert.deepEqual(plain(section.chapters.map(chapter => chapter.id)), plain(subjects[section.id].chapters.map(chapter => chapter.id)));
    }
    assert.equal(examSections, subjectSections);
    for (const catalog of [reviewCatalog, bookmarkCatalog, examCatalog]) {
        assert.deepEqual(plain(catalog.map(item => [item.subjectId, item.chapterId, item.questionId])), plain(refs));
    }
    assert.ok(reviewCatalog.every(item => item.question.id === item.questionId));
    assert.ok(bookmarkCatalog.every(item => !('question' in item)));
});

test('subject and chapter routes list exactly the registry and reject unknown IDs at the router', () => {
    const subjectRoute = load('app/subjects/[subjectId]/page.tsx');
    const chapterRoute = load('app/subjects/[subjectId]/[chapterId]/page.tsx');
    const plain = value => JSON.parse(JSON.stringify(value));
    assert.deepEqual(plain(subjectRoute.generateStaticParams()), Object.keys(subjects).map(subjectId => ({ subjectId })));
    assert.deepEqual(plain(chapterRoute.generateStaticParams()), Object.entries(subjects).flatMap(([subjectId, subject]) =>
        subject.chapters.map(chapter => ({ subjectId, chapterId: chapter.id }))));
    assert.equal(subjectRoute.dynamicParams, false);
    assert.equal(chapterRoute.dynamicParams, false);
});
