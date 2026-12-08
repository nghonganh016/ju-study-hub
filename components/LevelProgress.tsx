"use client";

import { useEffect, useState } from "react";
import { getActiveIdentity } from "@/lib/active-identity";
import { matchesStorageEvent } from "@/lib/identity";
import { quizProgressKey, readLevelProgress, summarizeProgress } from "@/lib/quiz-progress";
import { localStudyStorage } from "@/lib/storage";
import styles from "@/components/LevelSelect.module.css";

type ProgressQuestion = { id: string; options: { id: string }[]; correctOptionId: string };
type Snapshot = ReturnType<typeof summarizeProgress> | "unavailable" | null;

export default function LevelProgress({ subjectId, chapterId, chapterTitle, questions }: {
    subjectId: string; chapterId: string; chapterTitle: string; questions: ProgressQuestion[];
}) {
    const [snapshot, setSnapshot] = useState<Snapshot>(null);
    const key = quizProgressKey(subjectId, chapterId);

    useEffect(() => {
        const refresh = () => {
            try {
                setSnapshot(readLevelProgress(localStudyStorage, key, questions));
            } catch {
                setSnapshot("unavailable");
            }
        };
        const onStorage = (event: StorageEvent) => {
            if (matchesStorageEvent(getActiveIdentity(), event.key, key)) refresh();
        };
        refresh();
        window.addEventListener("focus", refresh);
        window.addEventListener("pageshow", refresh);
        window.addEventListener("storage", onStorage);
        return () => {
            window.removeEventListener("focus", refresh);
            window.removeEventListener("pageshow", refresh);
            window.removeEventListener("storage", onStorage);
        };
    }, [key, questions]);

    const total = questions.length;
    const summary = typeof snapshot === "object" && snapshot !== null ? snapshot : null;
    const submitted = summary?.submitted ?? 0;
    const correct = summary?.correct ?? 0;
    const wrong = summary?.wrong ?? 0;
    const label = total === 0 ? "Chưa có câu hỏi"
        : snapshot === null ? "Đang đọc tiến độ"
        : snapshot === "unavailable" ? "Không đọc được tiến độ"
        : submitted === total ? "Đã hoàn thành"
        : submitted > 0 || snapshot.hasAnswers ? `Đã chấm ${submitted}/${total} câu` : "Chưa bắt đầu";
    const countInStatus = label.startsWith("Đã chấm");
    // Red is never the only signal: the counts are written out next to the bar.
    const tally = submitted > 0 ? `${correct} đúng · ${wrong} sai` : "";
    const valueText = tally ? `${label}, ${correct} đúng, ${wrong} sai` : label;

    return (
        <span className={styles.progressBlock}>
            {!countInStatus && total > 0 && <span className={styles.questionCount}>{total} câu hỏi</span>}
            <span className={styles.progressStatus}>{label}{total > 0 && submitted === total && <span aria-hidden="true"> ✓</span>}
                {tally && <span className={styles.progressTally}>
                    {" · "}<span className={styles.tallyCorrect}>{correct} đúng</span>
                    {" · "}<span className={styles.tallyWrong}>{wrong} sai</span>
                </span>}
            </span>
            {total > 0 && <span className={styles.progressTrack} role="progressbar"
                aria-label={`Tiến độ ${chapterTitle}: ${valueText}`} aria-valuemin={0} aria-valuemax={total}
                aria-valuenow={snapshot === null || snapshot === "unavailable" ? undefined : submitted}
                aria-valuetext={valueText}>
                <span className={styles.progressFill} style={{ width: `${correct / total * 100}%` }} />
                <span className={styles.progressWrong} style={{ width: `${wrong / total * 100}%` }} />
            </span>}
        </span>
    );
}
