import { knowledgePool } from "../db/client";

export interface SearchResult {
    chunkId: string;
    documentId: string;
    content: string;
    similarity: number;
}

export async function searchSimilarChunks(
    embedding: number[],
    limit = 5
): Promise<SearchResult[]> {
    if (embedding.length !== 768 || !embedding.every(Number.isFinite)) {
        throw new Error("Invalid query embedding.");
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 20) {
        throw new Error("Search limit must be between 1 and 20.");
    }

    const vector = `[${embedding.join(",")}]`;

    const result = await knowledgePool.query<{
        id: string;
        document_id: string;
        content: string;
        similarity: number;
    }>(
        `
        SELECT
            id,
            document_id,
            content,
            1 - (embedding <=> $1::vector) AS similarity
        FROM knowledge_chunks
        WHERE embedding IS NOT NULL
        ORDER BY embedding <=> $1::vector
        LIMIT $2
        `,
        [vector, limit]
    );

    return result.rows.map((row) => ({
        chunkId: row.id,
        documentId: row.document_id,
        content: row.content,
        similarity: Number(row.similarity),
    }));
}
