
import { randomUUID } from "node:crypto";
import {
    mkdir,
    rename,
    writeFile,
} from "node:fs/promises";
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

export async function saveHLDDraft(
    input: unknown,
): Promise<StoredHLDDraft> {
    const document = validateHLDDocument(input);

    const now = new Date().toISOString();

    const draft: StoredHLDDraft = {
        id: randomUUID(),
        document,
        status: "draft",
        createdAt: now,
        updatedAt: now,
    };

    await mkdir(DRAFT_DIRECTORY, {
        recursive: true,
    });

    const destination = path.join(
        DRAFT_DIRECTORY,
        `${document.metadata.slug}.json`,
    );

    const temporary = path.join(
        DRAFT_DIRECTORY,
        `.${draft.id}.tmp`,
    );

    try {
        await writeFile(
            temporary,
            JSON.stringify(draft, null, 2),
            {
                encoding: "utf8",
                flag: "wx",
            },
        );

        // Do not overwrite an existing draft.
        await rename(temporary, destination);
    } catch (error) {
        const { unlink } = await import("node:fs/promises");
        await unlink(temporary).catch(() => undefined);
        throw error;
    }

    return draft;
}
