
import { validateHLDDocument } from "../schemas/hld.schema";
import type { HLDDocument } from "../schemas/hld.schema";
import { detectHLDDuplicate } from "../validation/duplicate-check";
import type { DuplicateCandidate } from "../validation/duplicate-check";
import type { HLDGenerator } from "./generator.interface";
import { YouTubeHLDGenerator } from "./template-generator";

export type HLDGenerationStatus =
    | "draft"
    | "duplicate"
    | "failed";

export interface HLDGenerationPipelineResult {
    status: HLDGenerationStatus;
    document?: HLDDocument;
    duplicate?: {
        matchedSlug?: string;
        matchedTitle?: string;
        score: number;
    };
    errors: string[];
    generatedAt: string;
}

export async function runHLDGeneration(
    generator: HLDGenerator,
    existing: DuplicateCandidate[] = [],
): Promise<HLDGenerationPipelineResult> {
    const generatedAt = new Date().toISOString();

    try {
        const rawDocument = await generator.generate();

        const document = validateHLDDocument(rawDocument);

        const duplicate = detectHLDDuplicate(
            document,
            existing,
        );

        if (duplicate.isDuplicate) {
            return {
                status: "duplicate",
                duplicate: {
                    matchedSlug: duplicate.matchedSlug,
                    matchedTitle: duplicate.matchedTitle,
                    score: duplicate.score,
                },
                errors: [],
                generatedAt,
            };
        }

        return {
            status: "draft",
            document,
            errors: [],
            generatedAt,
        };
    } catch (error) {
        return {
            status: "failed",
            errors: [
                error instanceof Error
                    ? error.message
                    : "Unknown HLD generation error",
            ],
            generatedAt,
        };
    }
}

export async function runYouTubeHLDGeneration(
    existing: DuplicateCandidate[] = [],
): Promise<HLDGenerationPipelineResult> {
    return runHLDGeneration(
        new YouTubeHLDGenerator(),
        existing,
    );
}
