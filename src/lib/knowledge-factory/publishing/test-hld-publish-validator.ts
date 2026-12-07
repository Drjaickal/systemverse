
import { youtubeHLD } from "../templates/youtube.hld";
import { validateHLDForPublishing } from "./hld-publish-validator";

async function main() {
    console.log("=== HLD Publishing Eligibility Tests ===");

    const approvedDocument = {
        ...youtubeHLD,
        review: {
            status: "approved" as const,
            reviewedBy: "SystemVerse Maintainer",
            reviewedAt: new Date().toISOString(),
            reviewNotes: "Workflow validation test.",
        },
    };

    const approvedResult =
        validateHLDForPublishing(approvedDocument);

    console.log("\nTest 1 — Approved document:");
    console.log("Eligible:", approvedResult.eligible);
    console.log("Errors:", approvedResult.errors);

    const draftDocument = {
        ...youtubeHLD,
        review: {
            status: "draft" as const,
        },
    };

    const draftResult =
        validateHLDForPublishing(draftDocument);

    console.log("\nTest 2 — Draft document:");
    console.log("Eligible:", draftResult.eligible);
    console.log("Errors:", draftResult.errors);

    if (!approvedResult.eligible) {
        throw new Error("Approved test document should be eligible.");
    }

    if (draftResult.eligible) {
        throw new Error("Draft document must not be eligible.");
    }

    console.log("\nAll publishing eligibility tests passed!");
}

main().catch((error) => {
    console.error("Publishing test failed:", error);
    process.exitCode = 1;
});
