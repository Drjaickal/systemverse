import type { HLDDocument } from "../schemas/hld.schema";

export interface HLDPublishValidation {
    eligible: boolean;
    errors: string[];
}

export function validateHLDForPublishing(
    document: HLDDocument,
): HLDPublishValidation {
    const errors: string[] = [];

    const review = document.review;

    if (review.status !== "approved") {
        errors.push("Document must be approved.");
    }

    if (!review.reviewedBy?.trim()) {
        errors.push("Reviewer identity is missing.");
    }

    if (!review.reviewedAt) {
        errors.push("Review timestamp is missing.");
    }

    if (!review.reviewNotes?.trim()) {
        errors.push("Review notes are missing.");
    }

    if (document.references.length === 0) {
        errors.push("At least one technical reference is required.");
    }

    if (!document.provenance.origin) {
        errors.push("Document provenance is missing.");
    }

    return {
        eligible: errors.length === 0,
        errors,
    };
}