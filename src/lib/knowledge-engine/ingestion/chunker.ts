
export interface ChunkOptions {
    maxChars?: number;
    overlapChars?: number;
}

export interface TextChunk {
    index: number;
    content: string;
}

const DEFAULT_MAX_CHARS = 1800;
const DEFAULT_OVERLAP_CHARS = 250;

function findBoundary(
    text: string,
    start: number,
    end: number
): number {
    const minimumBoundary =
        start + Math.floor((end - start) * 0.6);

    const separators = ["\n\n", "\n", ". ", " "];

    for (const separator of separators) {
        // Ensure the complete separator stays inside the chunk.
        const searchFrom = end - separator.length;
        const boundary = text.lastIndexOf(separator, searchFrom);

        if (boundary >= minimumBoundary) {
            return boundary + separator.length;
        }
    }

    return end;
}

export function chunkText(
    input: string,
    options: ChunkOptions = {}
): TextChunk[] {
    const text = input.trim().replace(/\r\n/g, "\n");

    if (!text) {
        return [];
    }

    const maxChars = options.maxChars ?? DEFAULT_MAX_CHARS;
    const overlapChars =
        options.overlapChars ?? DEFAULT_OVERLAP_CHARS;

    if (!Number.isInteger(maxChars) || maxChars < 1) {
        throw new Error("maxChars must be a positive integer.");
    }

    if (
        !Number.isInteger(overlapChars) ||
        overlapChars < 0 ||
        overlapChars >= maxChars
    ) {
        throw new Error(
            "overlapChars must be non-negative and smaller than maxChars."
        );
    }

    const chunks: TextChunk[] = [];
    let start = 0;

    while (start < text.length) {
        let end = Math.min(start + maxChars, text.length);

        if (end < text.length) {
            end = findBoundary(text, start, end);
        }

        // Defensive guarantee: never exceed maxChars.
        end = Math.min(end, start + maxChars);

        const content = text.slice(start, end).trim();

        if (content) {
            chunks.push({
                index: chunks.length,
                content,
            });
        }

        if (end >= text.length) {
            break;
        }

        const targetStart = Math.max(
            start + 1,
            end - overlapChars
        );

        let nextStart = targetStart;

        // Move backwards to preserve complete words in the overlap.
        while (
            nextStart > start &&
            !/\s/.test(text[nextStart - 1])
        ) {
            nextStart--;
        }

        // A continuous long token has no safe overlap boundary.
        // Start at end to guarantee forward progress.
        if (nextStart <= start) {
            nextStart = end;
        }

        // Final safety guard against an infinite loop.
        if (nextStart <= start) {
            throw new Error("Chunking failed to make forward progress.");
        }

        start = nextStart;
    }

    return chunks;
}
