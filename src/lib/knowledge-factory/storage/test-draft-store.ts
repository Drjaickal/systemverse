
import { saveHLDDraft } from "./draft-store";
import { youtubeHLD } from "../templates/youtube.hld";

async function main() {
    console.log("=== Knowledge Factory Draft Storage ===");

    const result = await saveHLDDraft(youtubeHLD);

    console.log("Saved successfully!");
    console.log("Draft ID:", result.id);
    console.log("Title:", result.document.metadata.title);
    console.log("Status:", result.status);
    console.log("Created:", result.createdAt);
}

main().catch((error) => {
    console.error("Draft storage failed:", error);
    process.exitCode = 1;
});
