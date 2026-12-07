
import type { HLDDocument } from "../schemas/hld.schema";

export interface DuplicateCandidate {
    slug: string;
    title: string;
    tags: string[];
}

export interface DuplicateResult {
    isDuplicate: boolean;
    matchedSlug?: string;
    matchedTitle?: string;
    score: number;
}

function normalize(value: string): string {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function calculateSimilarity(
    first: string,
    second: string,
): number {
    const a = new Set(normalize(first).split(" "));
    const b = new Set(normalize(second).split(" "));

    const intersection = [...a].filter(
        (word) => b.has(word),
    ).length;

    const union = new Set([...a, ...b]).size;

    return union === 0 ? 0 : intersection / union;
}

export function detectHLDDuplicate(
    candidate: HLDDocument,
    existing: DuplicateCandidate[],
): DuplicateResult {
    for (const item of existing) {
        if (
            item.slug === candidate.metadata.slug
        ) {
            return {
                isDuplicate: true,
                matchedSlug: item.slug,
                matchedTitle: item.title,
                score: 1,
            };
        }

        const titleScore = calculateSimilarity(
            candidate.metadata.title,
            item.title,
        );

        const candidateTags = new Set(
            candidate.metadata.tags.map(normalize),
        );

        const existingTags = new Set(
            item.tags.map(normalize),
        );

        const commonTags = [...candidateTags].filter(
            (tag) => existingTags.has(tag),
        ).length;

        const totalTags = new Set([
            ...candidateTags,
            ...existingTags,
        ]).size;

        const tagScore = totalTags === 0
            ? 0
            : commonTags / totalTags;

        const score = titleScore * 0.7 + tagScore * 0.3;

        if (score >= 0.65) {
            return {
                isDuplicate: true,
                matchedSlug: item.slug,
                matchedTitle: item.title,
                score,
            };
        }
    }

    return {
        isDuplicate: false,
        score: 0,
    };
}
