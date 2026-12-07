
import assert from "node:assert/strict";
import {
    mkdir,
    readFile,
    unlink,
    writeFile,
} from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import type { TechnicalReview } from "../schemas/common.schema";
import { youtubeHLD } from "../templates/youtube.hld";
import { publishHLDDocument } from "./hld-publisher";

const ROOT = path.join(
    process.cwd(),
    "src",
    "content",
    "knowledge",
);

const APPROVED = path.join(ROOT, "approved", "hld");
const PUBLISHED = path.join(ROOT, "published", "hld");

function createChecklist(
    decision: "pass" | "needs-revision" = "pass",
): TechnicalReview {
    const item = {
        decision,
        notes: "Automated publisher test fixture notes.",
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

async function createApprovedFixture(
    slug: string,
    technicalReview?: TechnicalReview,
) {
    const now = new Date().toISOString();

    const review = {
        status: "approved" as const,
        reviewedBy: "Automated Test",
        reviewedAt: now,
        reviewNotes: "Temporary publisher test fixture.",
        ...(technicalReview ? { technicalReview } : {}),
    };

    const document = {
        ...youtubeHLD,
        metadata: {
            ...youtubeHLD.metadata,
            slug,
            title: "Publisher Safety Test",
        },
        review,
    };

    const fixture = {
        id: randomUUID(),
        document,
        status: "draft" as const,
        createdAt: now,
        updatedAt: now,
    };

    const source = path.join(APPROVED, `${slug}.json`);
    const destination = path.join(PUBLISHED, `${slug}.json`);

    await writeFile(
        source,
        JSON.stringify(fixture, null, 2),
        { encoding: "utf8", flag: "wx" },
    );

    return { source, destination };
}

async function main() {
    console.log("=== HLD Publisher Tests ===");

    const testId = randomUUID();
    const cleanupPaths: string[] = [];

    try {
        await mkdir(APPROVED, { recursive: true });
        await mkdir(PUBLISHED, { recursive: true });

        // Test 1: Missing checklist must block publication.
        const missing = await createApprovedFixture(
            `publisher-missing-${testId}`,
        );

        cleanupPaths.push(missing.source, missing.destination);

        const missingResult = await publishHLDDocument(
            `publisher-missing-${testId}`,
        );

        assert.equal(missingResult.success, false);
        assert.ok(
            missingResult.errors.some((error) =>
                error.includes("Technical review checklist is required"),
            ),
        );

        console.log("PASS: Missing checklist blocks publication.");

        // Test 2: Outstanding revisions must block publication.
        const revisionSlug = `publisher-revision-${testId}`;

        const revision = await createApprovedFixture(
            revisionSlug,
            createChecklist("needs-revision"),
        );

        cleanupPaths.push(revision.source, revision.destination);

        const revisionResult = await publishHLDDocument(revisionSlug);

        assert.equal(revisionResult.success, false);
        assert.ok(
            revisionResult.errors.some((error) =>
                error.includes("requires revision"),
            ),
        );

        console.log("PASS: Needs-revision blocks publication.");

        // Test 3: Complete review allows publication.
        const validSlug = `publisher-valid-${testId}`;

        const valid = await createApprovedFixture(
            validSlug,
            createChecklist(),
        );

        cleanupPaths.push(valid.source, valid.destination);

        const first = await publishHLDDocument(validSlug);

        assert.equal(first.success, true);
        assert.ok(first.publishedAt);

        const publishedRaw = await readFile(
            valid.destination,
            "utf8",
        );

        const published = JSON.parse(publishedRaw);

        assert.equal(published.status, "published");
        assert.equal(published.publication.status, "published");
        assert.equal(
            published.document.review.technicalReview.architecture.decision,
            "pass",
        );

        console.log("PASS: Fully reviewed HLD publishes successfully.");

        // Test 4: Duplicate publication must fail.
        const second = await publishHLDDocument(validSlug);

        assert.equal(second.success, false);

        console.log("PASS: Duplicate publication is blocked.");

        console.log("\nAll publisher tests passed.");
    } finally {
        for (const filePath of cleanupPaths) {
            await unlink(filePath).catch(() => undefined);
        }

        console.log("Temporary publisher fixtures cleaned up.");
    }
}

main().catch((error) => {
    console.error("Publisher tests failed:", error);
    process.exitCode = 1;
});
