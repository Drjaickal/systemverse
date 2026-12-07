import { getAllHLDDrafts } from "./draft-reader";

async function main() {
    console.log("=== Knowledge Factory Draft Reader ===");

    const drafts = await getAllHLDDrafts();

    console.log("Total drafts:", drafts.length);

    for (const draft of drafts) {
        console.log("-----------------------------");
        console.log("ID:", draft.id);
        console.log("Title:", draft.document.metadata.title);
        console.log("Slug:", draft.document.metadata.slug);
        console.log("Status:", draft.status);
    }
}

main().catch((error) => {
    console.error("Draft reader failed:", error);
    process.exitCode = 1;
});