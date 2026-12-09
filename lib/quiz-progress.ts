import type { StudyStorage } from "./storage";

// correctOptionId is optional: callers that only need positions or completion leave it out,
// and then the summary reports no correct or wrong counts.
type ProgressQuestion = { id: string; options: readonly { id: string }[]; correctOptionId?: string };

export function quizProgressKey(subjectId: string, chapterId: string) {
    return `ju-study-hub:quiz-progress:${subjectId}:${chapterId}`;
}

export type Answer = { optionId: string; isSubmitted: boolean };

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function restoreProgress(raw: string | null, questions: readonly ProgressQuestion[]) {
    const answers: Record<string, Answer> = {};
    let currentIndex = 0;
    try {
        const saved: unknown = JSON.parse(raw ?? "null");
        if (!isRecord(saved) || saved.version !== 1) return { currentIndex, answers };
        currentIndex = Math.max(0, questions.findIndex((item) => item.id === saved.currentQuestionId));
        if (isRecord(saved.answers)) {
            for (const question of questions) {
                if (!Object.hasOwn(saved.answers, question.id)) continue;
                const answer = saved.answers[question.id];
                if (isRecord(answer) && typeof answer.optionId === "string"
                    && typeof answer.isSubmitted === "boolean"
                    && question.options.some((option) => option.id === answer.optionId)) {
                    answers[question.id] = { optionId: answer.optionId, isSubmitted: answer.isSubmitted };
                }
            }
        }
    } catch {
        // Recover valid fragments without letting malformed storage stop a quiz.
    }
    return { currentIndex, answers };
}

// A deep link names one question. An empty or repeated parameter is ambiguous, so
// it selects nothing and the quiz falls back to the saved position.
export function questionIdFromSearchParams(params: { getAll(name: string): string[] }) {
    const values = params.getAll("questionId");
    return values.length === 1 && values[0] ? values[0] : null;
}

export function questionIndexFromLink(questions: readonly ProgressQuestion[], questionId: string | null | undefined, fallbackIndex: number) {
    const index = questionId ? questions.findIndex(question => question.id === questionId) : -1;
    return index >= 0 ? index : fallbackIndex;
}

export function isProgressComplete(raw: string | null, questions: readonly ProgressQuestion[]) {
    const { answers } = restoreProgress(raw, questions);
    return questions.length > 0 && questions.every(question => answers[question.id]?.isSubmitted === true);
}

export function summarizeProgress(raw: string | null, questions: readonly ProgressQuestion[]) {
    const { answers } = restoreProgress(raw, questions);
    let correct = 0;
    let wrong = 0;
    for (const question of questions) {
        const answer = answers[question.id];
        if (!answer?.isSubmitted || question.correctOptionId === undefined) continue;
        if (answer.optionId === question.correctOptionId) correct += 1;
        else wrong += 1;
    }
    return {
        submitted: Object.values(answers).filter(answer => answer.isSubmitted).length,
        correct,
        wrong,
        hasAnswers: Object.keys(answers).length > 0,
        total: questions.length,
    };
}

export function readLevelProgress(storage: Pick<StudyStorage, "getItem">, key: string,
    questions: readonly ProgressQuestion[]) {
    try {
        return summarizeProgress(storage.getItem(key), questions);
    } catch {
        return "unavailable" as const;
    }
}
