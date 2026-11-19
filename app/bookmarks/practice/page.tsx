import BookmarkPractice from "@/components/BookmarkPractice";
import { reviewCatalog, subjectSections } from "@/data/catalog";

export default function BookmarkPracticePage() {
    return <BookmarkPractice catalog={reviewCatalog} sections={subjectSections} />;
}
