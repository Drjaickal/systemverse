
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

import {
    getAllHLDDrafts,
    type StoredHLDDraft,
} from "../storage/draft-reader";

export type HLDReviewDecision = "approved" | "rejected";

export interface HLDReviewInput {
    draftId: string;
    decision: HLDReviewDecision;
    reviewedBy: string;
    reviewNotes: string;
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

    const drafts = await getAllHLDDrafts();

    const draft = drafts.find(
        (item) => item.id === input.draftId,
    );

    if (!draft) {
        throw new Error(`Draft not found: ${input.draftId}`);
    }

    const source = path.join(
        DRAFT_DIRECTORY,
        `${draft.document.metadata.slug}.json`,
    );

    const destinationDirectory =
        input.decision === "approved"
            ? APPROVED_DIRECTORY
            : REJECTED_DIRECTORY;

    await mkdir(destinationDirectory, { recursive: true });

    const destination = path.join(
        destinationDirectory,
        `${draft.document.metadata.slug}.json`,
    );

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
            },
        },
        updatedAt: now,
    };

    // Exclusive creation: never overwrite an existing document.
    await writeFile(
        destination,
        JSON.stringify(reviewedDraft, null, 2),
        {
            encoding: "utf8",
            flag: "wx",
        },
    );

    try {
        // Remove the source only after the destination is written.
        await unlink(source);
    } catch (error) {
        // Roll back the newly created destination if source removal fails.
        await unlink(destination).catch(() => undefined);
        throw error;
    }

    return reviewedDraft;
}
