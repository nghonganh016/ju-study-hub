import { subjectSections } from "./catalog";
import { subjects } from "./subjects";
import type { ExamCatalogItem } from "../lib/exam";

export const examSections = subjectSections;

export const examCatalog: ExamCatalogItem[] = Object.entries(subjects).flatMap(([subjectId, subject]) =>
    subject.chapters.flatMap(chapter => chapter.questions.map(question => ({
        subjectId, chapterId: chapter.id, questionId: question.id,
        subjectTitle: subject.title, chapterTitle: chapter.title,
        contentRevision: chapter.revision, question,
    }))));
