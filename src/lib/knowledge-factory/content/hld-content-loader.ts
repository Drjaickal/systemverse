
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import {
    validateHLDDocument,
    type HLDDocument,
} from "../schemas/hld.schema";

import { validateHLDForPublishing } from "../publishing/hld-publish-validator";

export interface PublishedHLDDocument {
    id: string;
    document: HLDDocument;
    status: "published";
    createdAt: string;
    updatedAt: string;
    publication: {
        status: "published";
        publishedAt: string;
    };
}

const PUBLISHED_DIRECTORY = path.join(
    process.cwd(),
    "src",
    "content",
    "knowledge",
    "published",
    "hld",
);

export async function getPublishedHLDs(): Promise<
    PublishedHLDDocument[]
> {
    let files: string[];

    try {
        files = await readdir(PUBLISHED_DIRECTORY);
    } catch (error) {
        if (
            error instanceof Error &&
            "code" in error &&
            error.code === "ENOENT"
        ) {
            return [];
        }

        throw error;
    }

    const documents: PublishedHLDDocument[] = [];

    for (const file of files.sort()) {
        if (!file.endsWith(".json")) continue;

        const filePath = path.join(PUBLISHED_DIRECTORY, file);
        const raw = await readFile(filePath, "utf8");
        const parsed: unknown = JSON.parse(raw);

        if (typeof parsed !== "object" || parsed === null) {
            throw new Error(`Invalid published document: ${file}`);
        }

        const envelope = parsed as Record<string, unknown>;

        if (
            typeof envelope.id !== "string" ||
            typeof envelope.createdAt !== "string" ||
            typeof envelope.updatedAt !== "string" ||
            !("document" in envelope)
        ) {
            throw new Error(`Invalid document envelope: ${file}`);
        }

        if (
            typeof envelope.publication !== "object" ||
            envelope.publication === null
        ) {
            throw new Error(`Missing publication metadata: ${file}`);
        }

        const publication = envelope.publication as Record<
            string,
            unknown
        >;

        if (
            publication.status !== "published" ||
            typeof publication.publishedAt !== "string" ||
            Number.isNaN(Date.parse(publication.publishedAt))
        ) {
            throw new Error(`Invalid publication metadata: ${file}`);
        }

        const document = validateHLDDocument(envelope.document);

        if (document.metadata.slug !== file.slice(0, -5)) {
            throw new Error(`Document slug mismatch: ${file}`);
        }

        if (document.review.status !== "approved") {
            throw new Error(`Document is not approved: ${file}`);
        }

        const eligibility = validateHLDForPublishing(document);

        if (!eligibility.eligible) {
            throw new Error(
                `Published document failed eligibility checks: ${file}\n` +
                eligibility.errors.join("\n"),
            );
        }

        documents.push({
            id: envelope.id,
            document,
            status: "published",
            createdAt: envelope.createdAt,
            updatedAt: envelope.updatedAt,
            publication: {
                status: "published",
                publishedAt: publication.publishedAt,
            },
        });
    }

    return documents;
}
