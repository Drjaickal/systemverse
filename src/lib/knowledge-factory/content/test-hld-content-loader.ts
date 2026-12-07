
import {
    mkdir,
    unlink,
    writeFile,
} from "node:fs/promises";
import path from "node:path";

import { youtubeHLD } from "../templates/youtube.hld";
import { getPublishedHLDs } from "./hld-content-loader";

const DIRECTORY = path.join(
    process.cwd(),
    "src",
    "content",
    "knowledge",
    "published",
    "hld",
);

const SLUG = "content-loader-test";
const FILE = path.join(DIRECTORY, `${SLUG}.json`);

async function main() {
    console.log("=== HLD Content Loader Tests ===");

    try {
        const now = new Date().toISOString();

        const document = {
            ...youtubeHLD,
            metadata: {
                ...youtubeHLD.metadata,
                slug: SLUG,
                title: "Content Loader Test",
            },
            review: {
                status: "approved" as const,
                reviewedBy: "Automated Test",
                reviewedAt: now,
                reviewNotes: "Temporary loader test fixture.",
            },
        };

        const fixture = {
            id: "loader-test",
            document,
            status: "draft" as const,
            createdAt: now,
            updatedAt: now,
            publication: {
                status: "published" as const,
                publishedAt: now,
            },
        };

        await mkdir(DIRECTORY, { recursive: true });

        await writeFile(
            FILE,
            JSON.stringify(fixture, null, 2),
            { encoding: "utf8", flag: "wx" },
        );

        const results = await getPublishedHLDs();

        console.log("Discovered documents:", results.length);

        const found = results.find(
            (item) => item.document.metadata.slug === SLUG,
        );

        if (!found) {
            throw new Error("Test document was not discovered.");
        }

        console.log("Found:", found.document.metadata.title);
        console.log("Publication:", found.publication.status);

        if (found.publication.status !== "published") {
            throw new Error("Publication status is incorrect.");
        }

        console.log("PASS: Published content discovered and validated.");
    } finally {
        await unlink(FILE).catch(() => undefined);
        console.log("Temporary test file cleaned up.");
    }
}

main().catch((error) => {
    console.error("Content loader test failed:", error);
    process.exitCode = 1;
});
