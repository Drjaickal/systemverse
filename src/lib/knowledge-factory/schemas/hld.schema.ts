
import { z } from "zod";
import {
    difficultySchema,
    knowledgeSlugSchema,
    provenanceSchema,
    referenceSchema,
    reviewSchema,
} from "./common.schema";

const sectionSchema = z.object({
    id: knowledgeSlugSchema,
    title: z.string().min(3),
    content: z.string().min(20),
    keyPoints: z.array(z.string().min(1)).default([]),
});

const requirementSchema = z.object({
    description: z.string().min(5),
    priority: z.enum(["must-have", "nice-to-have"]),
});

const apiSchema = z.object({
    method: z.enum([
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
    ]),
    endpoint: z.string().min(1),
    description: z.string().min(5),
});

export const hldDocumentSchema = z.object({
    version: z.literal(1),

    metadata: z.object({
        slug: knowledgeSlugSchema,
        title: z.string().min(5).max(150),
        description: z.string().min(20).max(500),
        category: knowledgeSlugSchema,
        difficulty: difficultySchema,
        estimatedMinutes: z.number().int().positive(),
        tags: z.array(z.string().min(1)).min(1),
    }),

    problemStatement: z.string().min(50),

    requirements: z.object({
        functional: z.array(requirementSchema).min(1),
        nonFunctional: z.array(requirementSchema).min(1),
    }),

    capacityEstimation: z.object({
        assumptions: z.array(z.string().min(1)).min(1),
        estimates: z.array(z.object({
            metric: z.string().min(1),
            value: z.string().min(1),
        })).min(1),
    }),

    architecture: z.object({
        overview: z.string().min(50),
        components: z.array(z.object({
            name: z.string().min(2),
            responsibility: z.string().min(10),
        })).min(1),
        dataFlow: z.array(z.string().min(5)).min(1),
    }),

    apiDesign: z.array(apiSchema).min(1),

    deepDives: z.array(sectionSchema).min(1),

    tradeoffs: z.array(z.object({
        decision: z.string().min(5),
        alternatives: z.array(z.string().min(1)).min(1),
        rationale: z.string().min(20),
    })).min(1),

    interviewFollowUps: z.array(z.object({
        question: z.string().min(5),
        answer: z.string().min(20),
        difficulty: difficultySchema,
    })).min(1),

    references: z.array(referenceSchema).min(1),

    provenance: provenanceSchema,
    review: reviewSchema,
});

export type HLDDocument = z.infer<
    typeof hldDocumentSchema
>;

export function validateHLDDocument(
    input: unknown,
): HLDDocument {
    return hldDocumentSchema.parse(input);
}
