
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

import type { TechnicalReview } from "../schemas/common.schema";
import { technicalReviewSchema } from "../schemas/common.schema";
import {
    getAllHLDDrafts,
    type StoredHLDDraft,
} from "../storage/draft-reader";
import { validateHLDForPublishing } from "../publishing/hld-publish-validator";

export type HLDReviewDecision = "approved" | "rejected";

export interface HLDReviewInput {
    draftId: string;
    decision: HLDReviewDecision;
    reviewedBy: string;
    reviewNotes: string;
    technicalReview: TechnicalReview;
}

const ROOT = path.join(
    process.cwd(),
    "src",
    "content",
    "knowledge",
);

const DRAFT_DIRECTORY = path.join(ROOT, "drafts", "hld");
const APPROVED_DIRECTORY = path.join(ROOT, "approved", "hld");
const REJECTED_DIRECTORY = path.join(ROOT, "rejected", "hld");

export async function reviewHLDDraft(
    input: HLDReviewInput,
): Promise<StoredHLDDraft> {
    if (!input.reviewedBy.trim()) {
        throw new Error("Reviewer identity is required.");
    }

    if (!input.reviewNotes.trim()) {
        throw new Error("Review notes are required.");
    }

    if (
        input.decision !== "approved" &&
        input.decision !== "rejected"
    ) {
        throw new Error("Invalid review decision.");
    }

    const checklist = technicalReviewSchema.safeParse(
        input.technicalReview,
    );

    if (!checklist.success) {
        throw new Error(
            `Invalid technical review checklist: ${checklist.error.message}`,
        );
    }

    if (
        input.decision === "approved" &&
        Object.entries(checklist.data).some(
            ([, item]) => item.decision === "needs-revision",
        )
    ) {
        throw new Error(
            "Cannot approve an HLD with outstanding revision requirements.",
        );
    }

    const drafts = await getAllHLDDrafts();
    const draft = drafts.find((item) => item.id === input.draftId);

    if (!draft) {
        throw new Error(`Draft not found: ${input.draftId}`);
    }

    const now = new Date().toISOString();

    const reviewedDraft: StoredHLDDraft = {
        ...draft,
        document: {
            ...draft.document,
            review: {
                ...draft.document.review,
                status: input.decision,
                reviewedBy: input.reviewedBy.trim(),
                reviewedAt: now,
                reviewNotes: input.reviewNotes.trim(),
                technicalReview: checklist.data,
            },
        },
        updatedAt: now,
    };

    if (input.decision === "approved") {
        const validation = validateHLDForPublishing(
            reviewedDraft.document,
        );

        if (!validation.eligible) {
            throw new Error(
                `HLD approval failed:\n${validation.errors.join("\n")}`,
            );
        }
    }

    const destinationDirectory =
        input.decision === "approved"
            ? APPROVED_DIRECTORY
            : REJECTED_DIRECTORY;

    await mkdir(destinationDirectory, { recursive: true });

    const filename = `${draft.document.metadata.slug}.json`;
    const source = path.join(DRAFT_DIRECTORY, filename);
    const destination = path.join(destinationDirectory, filename);

    await writeFile(
        destination,
        JSON.stringify(reviewedDraft, null, 2),
        {
            encoding: "utf8",
            flag: "wx",
        },
    );

    try {
        await unlink(source);
    } catch (error) {
        await unlink(destination).catch(() => undefined);
        throw error;
    }

    return reviewedDraft;
}
