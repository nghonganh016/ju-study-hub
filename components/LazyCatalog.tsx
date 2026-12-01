"use client";

import BookmarkedQuestions from "@/components/BookmarkedQuestions";
import BookmarkPractice from "@/components/BookmarkPractice";
import ExamApp from "@/components/ExamApp";
import ReviewMistakes from "@/components/ReviewMistakes";
import useLazyResource from "@/hooks/useLazyResource";
import { createLazyResource } from "@/lib/lazy-resource";

// The question bank is large and fixed. Pages send only a small shell; the bank
// is fetched as one shared, cacheable script chunk the first time a page needs it.
// Keep these as the only import() sites, so no route page bundles the bank into
// its own payload. Each component still receives the complete catalog.
const catalogResource = createLazyResource(() => import("@/data/catalog"));
const examCatalogResource = createLazyResource(() => import("@/data/exam-catalog"));

function CatalogStatus({ failed, onRetry }: { failed: boolean; onRetry: () => void }) {
    if (!failed) {
        return <main className="mx-auto flex min-h-screen max-w-xl items-center justify-center p-6" role="status">
            <p>Đang tải ngân hàng câu hỏi...</p>
        </main>;
    }
    return <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center gap-4 p-6" role="alert">
        <h1 className="text-xl font-bold">Chưa tải được ngân hàng câu hỏi</h1>
        <p>Hãy kiểm tra kết nối mạng rồi thử lại. Dữ liệu học đã lưu trên thiết bị không bị ảnh hưởng.</p>
        <button type="button" className="rounded-lg border px-4 py-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={onRetry}>
            Thử lại
        </button>
    </main>;
}

export function LazyReviewMistakes() {
    const { state, retry } = useLazyResource(catalogResource);
    if (state.status !== "ready") return <CatalogStatus failed={state.status === "error"} onRetry={retry} />;
    return <ReviewMistakes catalog={state.value.reviewCatalog} sections={state.value.subjectSections} />;
}

export function LazyBookmarkPractice() {
    const { state, retry } = useLazyResource(catalogResource);
    if (state.status !== "ready") return <CatalogStatus failed={state.status === "error"} onRetry={retry} />;
    return <BookmarkPractice catalog={state.value.reviewCatalog} sections={state.value.subjectSections} />;
}

export function LazyBookmarkedQuestions() {
    const { state, retry } = useLazyResource(catalogResource);
    if (state.status !== "ready") return <CatalogStatus failed={state.status === "error"} onRetry={retry} />;
    return <BookmarkedQuestions catalog={state.value.bookmarkCatalog} sections={state.value.subjectSections} />;
}

export function LazyExamApp({ initialView }: { initialView: "config" | "attempt" }) {
    const { state, retry } = useLazyResource(examCatalogResource);
    if (state.status !== "ready") return <CatalogStatus failed={state.status === "error"} onRetry={retry} />;
    return <ExamApp catalog={state.value.examCatalog} sections={state.value.examSections} initialView={initialView} />;
}
