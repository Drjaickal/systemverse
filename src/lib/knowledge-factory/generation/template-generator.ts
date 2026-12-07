
import { youtubeHLD } from "../templates/youtube.hld";
import type { HLDDocument } from "../schemas/hld.schema";
import type {
    HLDGenerator,
    GenerationResult,
} from "./generator.interface";

export class YouTubeHLDGenerator implements HLDGenerator {
    async generate(): Promise<HLDDocument> {
        return structuredClone(youtubeHLD);
    }
}

export async function generateYouTubeHLD(): Promise<
    GenerationResult<HLDDocument>
> {
    try {
        const generator = new YouTubeHLDGenerator();
        const document = await generator.generate();

        return {
            success: true,
            data: document,
            errors: [],
            generatedAt: new Date().toISOString(),
        };
    } catch (error) {
        return {
            success: false,
            errors: [
                error instanceof Error
                    ? error.message
                    : "Unknown generation error",
            ],
            generatedAt: new Date().toISOString(),
        };
    }
}
