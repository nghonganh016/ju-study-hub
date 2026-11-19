"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import QuizRunner from "@/components/QuizRunner";
import { questionIdFromSearchParams } from "@/lib/quiz-progress";
import type { MistakeRef } from "@/lib/mistakes";
import type { Question } from "@/types/quiz";

type QuizChapterProps = {
    subjectId: string;
    subjectTitle: string;
    chapterId: string;
    chapterTitle: string;
    questions: Question[];
    mistakeCatalog: MistakeRef[];
};

// The chapter page is prerendered, so the server cannot know ?questionId=. It is read
// here in the browser; the QuizRunner below only mounts once the real value is known,
// so the opening question is still chosen before progress is restored.
function QuizChapterWithLink(props: QuizChapterProps) {
    const requestedQuestionId = questionIdFromSearchParams(useSearchParams());
    return <QuizRunner {...props} requestedQuestionId={requestedQuestionId} />;
}

export default function QuizChapter(props: QuizChapterProps) {
    // useSearchParams needs a Suspense boundary in a prerendered page. The fallback is
    // what the static HTML contains until the script runs.
    return (
        <Suspense fallback={<main className="mx-auto flex min-h-screen max-w-xl items-center justify-center p-6" role="status">
            <p>Đang tải bài quiz...</p>
        </main>}>
            <QuizChapterWithLink {...props} />
        </Suspense>
    );
}
