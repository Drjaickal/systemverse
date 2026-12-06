
import { z } from "zod";

const textBlockSchema = z.object({
    type: z.literal("text"),
    content: z.string().min(1),
});

const headingBlockSchema = z.object({
    type: z.literal("heading"),
    level: z.union([z.literal(2), z.literal(3)]),
    content: z.string().min(1),
});

const listBlockSchema = z.object({
    type: z.literal("list"),
    ordered: z.boolean().default(false),
    items: z.array(z.string().min(1)).min(1),
});

const codeBlockSchema = z.object({
    type: z.literal("code"),
    language: z.string().min(1),
    code: z.string().min(1),
    caption: z.string().optional(),
});

const calloutBlockSchema = z.object({
    type: z.literal("callout"),
    tone: z.enum(["info", "warning", "success"]),
    title: z.string().min(1),
    content: z.string().min(1),
});

const blockSchema = z.discriminatedUnion("type", [
    textBlockSchema,
    headingBlockSchema,
    listBlockSchema,
    codeBlockSchema,
    calloutBlockSchema,
]);

const lessonSectionSchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    blocks: z.array(blockSchema).min(1),
});

export const lessonContentSchema = z.object({
    version: z.literal(1),
    overview: z.string().min(20),
    learningObjectives: z.array(z.string().min(1)).min(1),
    sections: z.array(lessonSectionSchema).min(1),
    realWorldScenario: z.object({
        title: z.string().min(1),
        description: z.string().min(20),
    }),
    interviewQuestions: z.array(
        z.object({
            question: z.string().min(1),
            answer: z.string().min(1),
            difficulty: z.enum(["beginner", "intermediate", "advanced"]),
        }),
    ),
    references: z.array(
        z.object({
            title: z.string().min(1),
            url: z.string().url(),
            sourceType: z.enum([
                "official-documentation",
                "research-paper",
                "technical-article",
            ]),
        }),
    ),
    simulationId: z.string().optional(),
});

export const lessonProvenanceSchema = z.object({
    origin: z.enum(["curated", "ai-generated"]),
    reviewStatus: z.enum(["reviewed", "unreviewed"]),
});

export const lessonDocumentSchema = z.object({
    content: lessonContentSchema,
    provenance: lessonProvenanceSchema,
});

export type LessonContent = z.infer<typeof lessonContentSchema>;
export type LessonDocument = z.infer<typeof lessonDocumentSchema>;
export type LessonBlock = z.infer<typeof blockSchema>;

export function validateLessonContent(input: unknown): LessonContent {
    return lessonContentSchema.parse(input);
}

export function validateLessonDocument(input: unknown): LessonDocument {
    return lessonDocumentSchema.parse(input);
}
