import BookmarkedQuestions from "@/components/BookmarkedQuestions";
import { bookmarkCatalog, subjectSections } from "@/data/catalog";

export default function BookmarksPage() {
    return <BookmarkedQuestions catalog={bookmarkCatalog} sections={subjectSections} />;
}
