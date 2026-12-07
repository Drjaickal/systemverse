
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
    validateHLDDocument,
    type HLDDocument,
} from "../schemas/hld.schema";
import { validateHLDForPublishing } from "./hld-publish-validator";

export interface HLDPublishResult {
    success: boolean;
    slug: string;
    publishedAt?: string;
    errors: string[];
}

const ROOT = path.join(
    process.cwd(),
    "src",
    "content",
    "knowledge",
);

const APPROVED_DIRECTORY = path.join(ROOT, "approved", "hld");
const PUBLISHED_DIRECTORY = path.join(ROOT, "published", "hld");

export async function publishHLDDocument(
    slug: string,
): Promise<HLDPublishResult> {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        return {
            success: false,
            slug,
            errors: ["Invalid document slug."],
        };
    }

    const source = path.join(
        APPROVED_DIRECTORY,
        `${slug}.json`,
    );

    const destination = path.join(
        PUBLISHED_DIRECTORY,
        `${slug}.json`,
    );

    try {
        const raw = await readFile(source, "utf8");
        const stored: unknown = JSON.parse(raw);

        if (
            typeof stored !== "object" ||
            stored === null ||
            !("document" in stored)
        ) {
            throw new Error("Invalid approved document envelope.");
        }

        const envelope = stored as Record<string, unknown>;
        const document: HLDDocument = validateHLDDocument(
            envelope.document,
        );

        if (document.metadata.slug !== slug) {
            throw new Error("Document slug does not match its filename.");
        }

        if (envelope.status !== "draft") {
            throw new Error("Unexpected stored document status.");
        }

        const eligibility = validateHLDForPublishing(document);

        if (!eligibility.eligible) {
            return {
                success: false,
                slug,
                errors: eligibility.errors,
            };
        }

        await mkdir(PUBLISHED_DIRECTORY, { recursive: true });

        const publishedAt = new Date().toISOString();

        const publishedDocument = {
            ...envelope,
            document,
            status: "published" as const,
            publication: {
                status: "published" as const,
                publishedAt,
            },
        };

        // Exclusive creation prevents overwriting published content.
        await writeFile(
            destination,
            JSON.stringify(publishedDocument, null, 2),
            {
                encoding: "utf8",
                flag: "wx",
            },
        );

        return {
            success: true,
            slug,
            publishedAt,
            errors: [],
        };
    } catch (error) {
        return {
            success: false,
            slug,
            errors: [
                error instanceof Error
                    ? error.message
                    : "Unknown publishing error",
            ],
        };
    }
}
