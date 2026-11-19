import { reviewCatalog, subjectSections } from "@/data/catalog";
import ReviewMistakes from "@/components/ReviewMistakes";

export default function ReviewPage() {
    return <ReviewMistakes catalog={reviewCatalog} sections={subjectSections} />;
}
