import BrowserRequestScene from "@/simulations/networking/browser-request/BrowserRequestScene";

export default function SimulationPreviewPage() {
    return (
        <main
            style={{
                maxWidth: 1100,
                margin: "0 auto",
                padding: 24,
            }}
        >
            <BrowserRequestScene />
        </main>
    );
}