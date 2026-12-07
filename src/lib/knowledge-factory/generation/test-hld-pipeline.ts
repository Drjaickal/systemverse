
import { runHLDGeneration, runYouTubeHLDGeneration } from "./hld-pipeline";
import type { HLDGenerator } from "./generator.interface";

class FailingHLDGenerator implements HLDGenerator {
    async generate(): Promise<never> {
        throw new Error("Simulated generation failure");
    }
}

async function main() {
    console.log("=== Knowledge Factory HLD Tests ===");

    // Test 1: New content.
    const first = await runYouTubeHLDGeneration();

    console.log("\nTest 1 — New generation:");
    console.log("Status:", first.status);
    console.log("Title:", first.document?.metadata.title);

    // Test 2: Duplicate content.
    const second = await runYouTubeHLDGeneration([
        {
            slug: "design-youtube",
            title: "Design YouTube: High-Level System Design",
            tags: ["system-design", "hld", "video-streaming"],
        },
    ]);

    console.log("\nTest 2 — Duplicate detection:");
    console.log("Status:", second.status);
    console.log("Matched:", second.duplicate?.matchedTitle);

    // Test 3: Failed generation.
    const third = await runHLDGeneration(
        new FailingHLDGenerator(),
    );

    console.log("\nTest 3 — Failure handling:");
    console.log("Status:", third.status);
    console.log("Error:", third.errors[0]);
}

main().catch(console.error);
