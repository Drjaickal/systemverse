
import assert from "node:assert/strict";
import {
    mkdir,
    readFile,
    unlink,
    writeFile,
} from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import { youtubeHLD } from "../templates/youtube.hld";
import type { TechnicalReview } from "../schemas/common.schema";
import { reviewHLDDraft } from "./hld-review";

const ROOT = path.join(
    process.cwd(),
    "src",
    "content",
    "knowledge",
);

const DRAFT_DIRECTORY = path.join(ROOT, "drafts", "hld");
const APPROVED_DIRECTORY = path.join(ROOT, "approved", "hld");
const REJECTED_DIRECTORY = path.join(ROOT, "rejected", "hld");

function createChecklist(
    decision: "pass" | "needs-revision" = "pass",
): TechnicalReview {
    const item = {
        decision,
        notes: "Automated test fixture review notes.",
    } as const;

    return {
        requirements: item,
        capacityEstimation: item,
        architecture: item,
        apiAndDataModel: item,
        reliabilityAndSecurity: item,
        tradeoffs: item,
        references: item,
        interviewReadiness: item,
    };
}

async function createDraft(slug: string) {
    await mkdir(DRAFT_DIRECTORY, { recursive: true });

    const now = new Date().toISOString();

    const document = {
        ...youtubeHLD,
        metadata: {
            ...youtubeHLD.metadata,
            slug,
        },
        review: {
            status: "draft" as const,
        },
    };

    const draft = {
        id: randomUUID(),
        status: "draft",
        createdAt: now,
        updatedAt: now,
        document,
    };

    const filePath = path.join(
        DRAFT_DIRECTORY,
        `${slug}.json`,
    );

    await writeFile(
        filePath,
        JSON.stringify(draft, null, 2),
        { encoding: "utf8", flag: "wx" },
    );

    return { draft, filePath };
}

async function main() {
    console.log("=== HLD Review Workflow Tests ===");

    const testId = randomUUID();
    const cleanupPaths: string[] = [];

    try {
        // Test 1: Approval without a checklist must fail.
        const missing = await createDraft(
            `test-review-missing-${testId}`,
        );
        cleanupPaths.push(missing.filePath);

        await assert.rejects(
            () =>
                reviewHLDDraft({
                    draftId: missing.draft.id,
                    decision: "approved",
                    reviewedBy: "Automated Test",
                    reviewNotes: "Missing checklist test.",
                    technicalReview: undefined,
                } as never),
            /Invalid technical review checklist/,
        );

        console.log("PASS: Missing checklist blocks approval.");

        // Test 2: Outstanding revisions must block approval.
        const revision = await createDraft(
            `test-review-revision-${testId}`,
        );
        cleanupPaths.push(revision.filePath);

        await assert.rejects(
            () =>
                reviewHLDDraft({
                    draftId: revision.draft.id,
                    decision: "approved",
                    reviewedBy: "Automated Test",
                    reviewNotes: "Revision requirement test.",
                    technicalReview: createChecklist("needs-revision"),
                }),
            /Cannot approve an HLD/,
        );

        console.log("PASS: Needs-revision blocks approval.");

        // Test 3: A complete checklist allows approval.
        const approved = await createDraft(
            `test-review-approved-${testId}`,
        );

        const approvedPath = path.join(
            APPROVED_DIRECTORY,
            `${approved.draft.document.metadata.slug}.json`,
        );

        cleanupPaths.push(approved.filePath, approvedPath);

        const result = await reviewHLDDraft({
            draftId: approved.draft.id,
            decision: "approved",
            reviewedBy: "Automated Test",
            reviewNotes: "Complete checklist approval test.",
            technicalReview: createChecklist(),
        });

        assert.equal(result.document.review.status, "approved");

        const saved = JSON.parse(
            await readFile(approvedPath, "utf8"),
        );

        assert.equal(
            saved.document.review.technicalReview.architecture.decision,
            "pass",
        );

        console.log("PASS: Complete checklist allows approval.");

        // Test 4: Rejection preserves revision feedback.
        const rejected = await createDraft(
            `test-review-rejected-${testId}`,
        );

        const rejectedPath = path.join(
            REJECTED_DIRECTORY,
            `${rejected.draft.document.metadata.slug}.json`,
        );

        cleanupPaths.push(rejected.filePath, rejectedPath);

        const rejectedResult = await reviewHLDDraft({
            draftId: rejected.draft.id,
            decision: "rejected",
            reviewedBy: "Automated Test",
            reviewNotes: "Revision feedback preservation test.",
            technicalReview: createChecklist("needs-revision"),
        });

        assert.equal(
            rejectedResult.document.review.status,
            "rejected",
        );

        assert.equal(
            rejectedResult.document.review.technicalReview?.architecture.decision,
            "needs-revision",
        );

        // Test 5: Concurrent reviews must not overwrite each other.
        const concurrent = await createDraft(
            `test-review-concurrent-${testId}`,
        );

        const concurrentPath = path.join(
            APPROVED_DIRECTORY,
            `${concurrent.draft.document.metadata.slug}.json`,
        );

        cleanupPaths.push(concurrent.filePath, concurrentPath);

        const attempts = await Promise.allSettled([
            reviewHLDDraft({
                draftId: concurrent.draft.id,
                decision: "approved",
                reviewedBy: "Reviewer One",
                reviewNotes: "Concurrent review test one.",
                technicalReview: createChecklist(),
            }),
            reviewHLDDraft({
                draftId: concurrent.draft.id,
                decision: "approved",
                reviewedBy: "Reviewer Two",
                reviewNotes: "Concurrent review test two.",
                technicalReview: createChecklist(),
            }),
        ]);

        assert.equal(
            attempts.filter((result) => result.status === "fulfilled").length,
            1,
        );

        assert.equal(
            attempts.filter((result) => result.status === "rejected").length,
            1,
        );

        const concurrentSaved = JSON.parse(
            await readFile(concurrentPath, "utf8"),
        );

        assert.ok(
            ["Reviewer One", "Reviewer Two"].includes(
                concurrentSaved.document.review.reviewedBy,
            ),
        );

        await assert.rejects(
            readFile(concurrent.filePath, "utf8"),
        );

        console.log("PASS: Concurrent reviews cannot overwrite each other.");


        console.log("PASS: Rejection preserves technical feedback.");

        console.log("All HLD review workflow tests passed.");
    } finally {
        for (const filePath of cleanupPaths) {
            await unlink(filePath).catch(() => undefined);
        }
    }
}

main().catch((error) => {
    console.error("HLD review tests failed:", error);
    process.exitCode = 1;

});
