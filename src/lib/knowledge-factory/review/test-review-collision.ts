import { reviewHLDDraft } from "./hld-review";

async function main() {
    console.log("=== Review Collision Protection Test ===");

    try {
        await reviewHLDDraft({
            draftId: "5a1f6065-16fc-48d5-8268-12e3b51f7d3f",
            decision: "approved",
            reviewedBy: "SystemVerse Maintainer",
            reviewNotes: "Collision protection test.",
        });

        throw new Error(
            "TEST FAILED: Existing approved document was unexpectedly modified.",
        );
    } catch (error) {
        const message =
            error instanceof Error ? error.message : String(error);

        if (message.includes("Draft not found")) {
            console.log("PASS: Previously reviewed draft cannot be reviewed again.");
        } else {
            throw error;
        }
    }

    console.log("Collision protection test completed.");
}

main().catch((error) => {
    console.error("Test failed:", error);
    process.exitCode = 1;
});