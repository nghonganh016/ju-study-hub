import type { BookmarkQuestion, BookmarkSection } from "../lib/bookmark-catalog";
import type { ReviewItem } from "../lib/mistakes";
import { subjects } from "./subjects";

// One place derives every client-facing view of the registry, so pages do not
// each rebuild it. Order follows the registry; IDs and content are not changed.

/** Subjects with chapter titles only, for scope pickers (Review, bookmarks, Exam). */
export const subjectSections: BookmarkSection[] = Object.entries(subjects).map(([id, subject]) => ({
    id,
    title: subject.title,
    chapters: subject.chapters.map(chapter => ({ id: chapter.id, title: chapter.title })),
}));

/** Full questions, for flows that grade answers (Review and bookmark practice). */
export const reviewCatalog: ReviewItem[] = Object.entries(subjects).flatMap(([subjectId, subject]) =>
    subject.chapters.flatMap(chapter => chapter.questions.map(question => ({
        subjectId, subjectTitle: subject.title, chapterId: chapter.id,
        chapterTitle: chapter.title, questionId: question.id, question,
    }))));

/** The bookmark list receives prompt text and IDs only, never correct answers. */
export const bookmarkCatalog: BookmarkQuestion[] = Object.entries(subjects).flatMap(([subjectId, subject]) =>
    subject.chapters.flatMap(chapter => chapter.questions.map(question => ({
        subjectId,
        chapterId: chapter.id,
        questionId: question.id,
        subjectTitle: subject.title,
        chapterTitle: chapter.title,
        prompt: question.prompt,
    }))));
