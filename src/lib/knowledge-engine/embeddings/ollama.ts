const OLLAMA_BASE_URL =
    process.env.OLLAMA_BASE_URL ?? "http://localhost:11434";

const EMBEDDING_MODEL =
    process.env.OLLAMA_EMBEDDING_MODEL ?? "nomic-embed-text";

const EMBEDDING_DIMENSIONS = 768;
const REQUEST_TIMEOUT_MS = 30000;

interface OllamaEmbeddingResponse {
    model: string;
    embeddings: number[][];
}

export async function generateEmbedding(
    input: string
): Promise<number[]> {
    const text = input.trim();

    if (!text) {
        throw new Error("Embedding input cannot be empty.");
    }

    const controller = new AbortController();
    const timeout = setTimeout(
        () => controller.abort(),
        REQUEST_TIMEOUT_MS
    );

    try {
        const response = await fetch(`${OLLAMA_BASE_URL}/api/embed`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: EMBEDDING_MODEL,
                input: text,
            }),
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(
                `Ollama embedding request failed: HTTP ${response.status}`
            );
        }

        const result =
            (await response.json()) as OllamaEmbeddingResponse;

        const embedding = result.embeddings?.[0];

        if (
            !embedding ||
            embedding.length !== EMBEDDING_DIMENSIONS ||
            !embedding.every(Number.isFinite)
        ) {
            throw new Error(
                `Invalid embedding response. Expected ${EMBEDDING_DIMENSIONS} finite values.`
            );
        }

        return embedding;
    } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
            throw new Error("Ollama embedding request timed out.");
        }

        throw error;
    } finally {
        clearTimeout(timeout);
    }
}
