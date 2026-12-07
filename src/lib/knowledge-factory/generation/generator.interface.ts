
import type { HLDDocument } from "../schemas/hld.schema";

export interface HLDGenerator {
    generate(): Promise<HLDDocument>;
}

export interface GenerationResult<T> {
    success: boolean;
    data?: T;
    errors: string[];
    generatedAt: string;
}
