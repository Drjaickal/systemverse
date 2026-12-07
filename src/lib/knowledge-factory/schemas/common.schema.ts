
import { z } from "zod";

export const knowledgeSlugSchema = z
    .string()
    .min(1)
    .max(120)
    .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug must contain lowercase letters, numbers and hyphens only.",
    );

export const difficultySchema = z.enum([
    "beginner",
    "intermediate",
    "advanced",
]);

export const provenanceSchema = z.object({
    origin: z.enum(["curated", "ai-generated"]),
    generator: z.string().optional(),
    model: z.string().optional(),
    generatedAt: z.string().datetime().optional(),
});

export const technicalReviewItemSchema = z.object({
    decision: z.enum([
        "pass",
        "needs-revision",
        "not-applicable",
    ]),
    notes: z.string().trim().min(10),
});

export const technicalReviewSchema = z.object({
    requirements: technicalReviewItemSchema,
    capacityEstimation: technicalReviewItemSchema,
    architecture: technicalReviewItemSchema,
    apiAndDataModel: technicalReviewItemSchema,
    reliabilityAndSecurity: technicalReviewItemSchema,
    tradeoffs: technicalReviewItemSchema,
    references: technicalReviewItemSchema,
    interviewReadiness: technicalReviewItemSchema,
});

export const reviewSchema = z.object({
    status: z.enum([
        "draft",
        "pending-review",
        "approved",
        "rejected",
    ]),
    reviewedBy: z.string().optional(),
    reviewedAt: z.string().datetime().optional(),
    reviewNotes: z.string().optional(),

    // Optional for existing drafts; mandatory for publication.
    technicalReview: technicalReviewSchema.optional(),
});

export const referenceSchema = z.object({
    title: z.string().min(3),
    url: z.string().url(),
    sourceType: z.enum([
        "official-documentation",
        "research-paper",
        "technical-article",
    ]),
});

export type KnowledgeProvenance = z.infer<
    typeof provenanceSchema
>;

export type KnowledgeReview = z.infer<
    typeof reviewSchema
>;

export type TechnicalReview = z.infer<
    typeof technicalReviewSchema
>;

export type KnowledgeReference = z.infer<
    typeof referenceSchema
>;
