import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import {
    validateHLDDocument,
    type HLDDocument,
} from "../schemas/hld.schema";

export interface StoredHLDDraft {
    id: string;
    document: HLDDocument;
    status: "draft";
    createdAt: string;
    updatedAt: string;
}

const DRAFT_DIRECTORY = path.join(
    process.cwd(),
    "src",
    "content",
    "knowledge",
    "drafts",
    "hld",
);

export async function getAllHLDDrafts(): Promise<StoredHLDDraft[]> {
    const files = await readdir(DRAFT_DIRECTORY);
    const drafts: StoredHLDDraft[] = [];

    for (const file of files) {
        if (!file.endsWith(".json")) continue;

        const filePath = path.join(DRAFT_DIRECTORY, file);
        const raw = await readFile(filePath, "utf8");
        const parsed: unknown = JSON.parse(raw);

        if (
            typeof parsed !== "object" ||
            parsed === null ||
            !("id" in parsed) ||
            !("status" in parsed) ||
            !("createdAt" in parsed) ||
            !("updatedAt" in parsed) ||
            !("document" in parsed)
        ) {
            throw new Error(`Invalid draft envelope: ${file}`);
        }

        const draft = parsed as Record<string, unknown>;
        const document = validateHLDDocument(draft.document);

        if (draft.status !== "draft") {
            throw new Error(`Unexpected draft status in ${file}`);
        }

        drafts.push({
            id: String(draft.id),
            document,
            status: "draft",
            createdAt: String(draft.createdAt),
            updatedAt: String(draft.updatedAt),
        });
    }

    return drafts;
}