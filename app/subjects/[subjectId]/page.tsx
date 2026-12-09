import Link from "next/link";
import { notFound } from "next/navigation";
import { subjects, isValidSubject } from "@/data/subjects";
import styles from "@/components/LevelSelect.module.css";
import LevelProgress from "@/components/LevelProgress";

type SubjectPageProps = {
    params: Promise<{ subjectId: string }>;
};

// Content lives in the repository, so every subject page is built once at build time.
// Unknown IDs return 404 without rendering on the server.
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(subjects).map((subjectId) => ({ subjectId }));
}

export default async function SubjectPage({ params }: SubjectPageProps) {
    const { subjectId } = await params;
    if (!isValidSubject(subjectId)) notFound();
    const subject = subjects[subjectId];
    return (
        <main className={styles.page} data-accent={subject.accent}>
            <div className={styles.content}>
                <header className={styles.header}>
                    <Link href="/" className={styles.brand} aria-label="Ju Study Hub, về trang chủ">
                        <span className={styles.brandMark} aria-hidden="true" />
                        Ju Study Hub
                    </Link>
                    <Link href="/" className={styles.backLink}>← Chọn môn học</Link>
                </header>

                <section className={styles.levels} aria-labelledby="levels-heading">
                    <div className={styles.intro}>
                        <p className={styles.eyebrow}>Chọn màn chơi của bạn</p>
                        <h1 id="levels-heading">{subject.title}</h1>
                        <p>Chọn chapter để bắt đầu ôn tập.</p>
                    </div>

                    <div className={styles.levelList}>
                        {subject.chapters.map((chapter, index) => (
                            <Link
                                key={chapter.id}
                                href={`/quiz/${subjectId}/${chapter.id}`}
                                className={styles.levelCard}
                            >
                                <span className={styles.levelMarker}>
                                    <span>Level</span>
                                    <strong>{String(index + 1).padStart(2, "0")}</strong>
                                </span>
                                <span className={styles.levelContent}>
                                    <span className={styles.levelTitle}>{chapter.title}</span>
                                    <LevelProgress subjectId={subjectId} chapterId={chapter.id} chapterTitle={chapter.title}
                                        questions={chapter.questions.map(question => ({
                                            id: question.id, correctOptionId: question.correctOptionId,
                                            options: question.options.map(option => ({ id: option.id })),
                                        }))} />
                                </span>
                                <span className={styles.levelArrow} aria-hidden="true">→</span>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
