
import urlLesson from "./what-happens-when-you-type-a-url";
import type { LessonDocument } from "@/lib/content/lesson-content-schema";

const documents: Record<string, LessonDocument> = {
    "what-happens-when-you-type-a-url": urlLesson,
};

export function getLessonDocument(
    slug: string,
): LessonDocument | undefined {
    return documents[slug];
}
