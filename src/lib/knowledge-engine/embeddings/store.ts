
import { PoolClient } from "pg";
import { knowledgePool } from "../db/client";

async function createContentHash(content: string): Promise<string> {
    const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(content)
    );

    return Array.from(new Uint8Array(digest))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
}

export async function storeEmbedding(
    documentId: string,
    content: string,
    embedding: number[],
    chunkIndex = 0,
    client?: PoolClient
): Promise<string> {
    if (!content.trim()) {
        throw new Error("Chunk content cannot be empty.");
    }

    if (!Number.isInteger(chunkIndex) || chunkIndex < 0) {
        throw new Error("Chunk index must be a non-negative integer.");
    }

    if (embedding.length !== 768 || !embedding.every(Number.isFinite)) {
        throw new Error("Invalid embedding: expected 768 finite values.");
    }

    const hash = await createContentHash(content);
    const vector = `[${embedding.join(",")}]`;

    const executor = client ?? knowledgePool;

    const result = await executor.query<{ id: string }>(
        `
        INSERT INTO knowledge_chunks (
            document_id,
            chunk_index,
            content,
            content_hash,
            embedding,
            token_count
        )
        VALUES ($1, $2, $3, $4, $5::vector, NULL)
        ON CONFLICT (document_id, chunk_index)
        DO UPDATE SET
            content = EXCLUDED.content,
            content_hash = EXCLUDED.content_hash,
            embedding = EXCLUDED.embedding
        RETURNING id
        `,
        [documentId, chunkIndex, content, hash, vector]
    );

    const row = result.rows[0];

    if (!row) {
        throw new Error("Failed to store knowledge embedding.");
    }

    return row.id;
}
