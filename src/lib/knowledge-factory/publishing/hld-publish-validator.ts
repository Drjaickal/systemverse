
import type { HLDDocument } from "../schemas/hld.schema";

export interface HLDPublishValidation {
    eligible: boolean;
    errors: string[];
}

const REQUIRED_REVIEW_CRITERIA = [
    "requirements",
    "capacityEstimation",
    "architecture",
    "apiAndDataModel",
    "reliabilityAndSecurity",
    "tradeoffs",
    "references",
    "interviewReadiness",
] as const;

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

    const technicalReview = review.technicalReview;

    if (!technicalReview) {
        errors.push(
            "Technical review checklist is required before publication.",
        );
    } else {
        for (const criterion of REQUIRED_REVIEW_CRITERIA) {
            const item = technicalReview[criterion];

            if (!item) {
                errors.push(
                    `Technical review criterion is missing: ${criterion}.`,
                );
                continue;
            }

            if (item.decision === "needs-revision") {
                errors.push(
                    `Technical review requires revision: ${criterion}.`,
                );
            }

            if (item.notes.trim().length < 10) {
                errors.push(
                    `Technical review notes are insufficient: ${criterion}.`,
                );
            }
        }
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
