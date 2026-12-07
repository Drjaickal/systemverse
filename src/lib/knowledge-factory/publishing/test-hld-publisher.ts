
import {
    mkdir,
    readFile,
    unlink,
    writeFile,
} from "node:fs/promises";
import path from "node:path";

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

const SLUG = "publisher-safety-test";

async function main() {
    const source = path.join(APPROVED, `${SLUG}.json`);
    const destination = path.join(PUBLISHED, `${SLUG}.json`);

    console.log("=== HLD Publisher Tests ===");

    try {
        const now = new Date().toISOString();

        const testDocument = {
            ...youtubeHLD,
            metadata: {
                ...youtubeHLD.metadata,
                slug: SLUG,
                title: "Publisher Safety Test",
            },
            review: {
                status: "approved" as const,
                reviewedBy: "Automated Test",
                reviewedAt: now,
                reviewNotes: "Temporary publisher test fixture.",
            },
        };

        const fixture = {
            id: "publisher-test",
            document: testDocument,
            status: "draft" as const,
            createdAt: now,
            updatedAt: now,
        };

        await mkdir(APPROVED, { recursive: true });
        await mkdir(PUBLISHED, { recursive: true });

        await writeFile(
            source,
            JSON.stringify(fixture, null, 2),
            { encoding: "utf8", flag: "wx" },
        );

        const first = await publishHLDDocument(SLUG);

        console.log("\nTest 1 — First publication:");
        console.log("Success:", first.success);
        console.log("Errors:", first.errors);

        if (!first.success) {
            throw new Error("First publication should succeed.");
        }

        const publishedRaw = await readFile(destination, "utf8");
        const published = JSON.parse(publishedRaw);

        if (
            published.status !== "published" ||
            published.publication?.status !== "published"
        ) {
            throw new Error("Published status is incorrect.");
        }

        console.log("Envelope status:", published.status);

        console.log("Published timestamp:", published.publication.publishedAt);

        const second = await publishHLDDocument(SLUG);

        console.log("\nTest 2 — Duplicate publication:");
        console.log("Success:", second.success);
        console.log("Error:", second.errors[0]);

        if (second.success) {
            throw new Error("Duplicate publication must fail.");
        }

        console.log("\nAll publisher tests passed!");
    } finally {
        await unlink(source).catch(() => undefined);
        await unlink(destination).catch(() => undefined);
        console.log("\nTemporary test files cleaned up.");
    }
}

main().catch((error) => {
    console.error("Publisher test failed:", error);
    process.exitCode = 1;
});
