
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getPublishedHLDs } from "@/lib/knowledge-factory/content/hld-content-loader";

interface HLDPageProps {
    params: Promise<{ slug: string }>;
}

export default function HLDPage({ params }: HLDPageProps) {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-[#080B12] px-6 py-20 text-white">
                    <div className="mx-auto max-w-7xl text-white/60">
                        Loading system design...
                    </div>
                </main>
            }
        >
            <HLDPageContent params={params} />
        </Suspense>
    );
}

async function HLDPageContent({ params }: HLDPageProps) {
    const { slug } = await params;
    const documents = await getPublishedHLDs();

    const published = documents.find(
        (item) => item.document.metadata.slug === slug,
    );

    if (!published) {
        notFound();
    }

    const { document } = published;

    const navigationItems = [
        ["problem", "Problem statement"],
        ["requirements", "Requirements"],
        ["capacity", "Capacity estimation"],
        ["architecture", "Architecture"],
        ["apis", "API design"],
        ["deep-dives", "Deep dives"],
        ["tradeoffs", "Trade-offs"],
        ["interview", "Interview questions"],
        ["references", "References"],
    ];

    return (
        <main className="min-h-screen bg-[#080B12] px-6 py-12 text-white md:px-10 md:py-16">
            <article className="mx-auto max-w-7xl">
                <Link
                    href="/"
                    className="text-sm text-white/60 transition hover:text-lime-300"
                >
                    ← Back to SystemVerse
                </Link>

                <header className="mt-10 max-w-4xl">
                    <div className="flex flex-wrap gap-2">
                        <span className="rounded-full border border-lime-400/30 px-3 py-1 text-xs text-lime-300">
                            HIGH-LEVEL DESIGN
                        </span>

                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                            {document.metadata.difficulty}
                        </span>

                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                            {document.metadata.estimatedMinutes} min read
                        </span>
                    </div>

                    <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
                        {document.metadata.title}
                    </h1>

                    <p className="mt-5 text-lg leading-8 text-white/60">
                        {document.metadata.description}
                    </p>

                    <p className="mt-5 text-sm text-white/40">
                        Published{" "}
                        {new Date(
                            published.publication.publishedAt,
                        ).toLocaleDateString("en-IN", {
                            dateStyle: "long",
                        })}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {document.metadata.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-md bg-white/5 px-3 py-1 text-xs text-white/50"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </header>

                <div className="mt-12 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
                    <aside className="h-fit rounded-xl border border-white/10 bg-white/[0.02] p-5 lg:sticky lg:top-8">
                        <p className="text-xs font-semibold uppercase tracking-widest text-lime-300">
                            On this page
                        </p>

                        <nav className="mt-5 space-y-3 text-sm text-white/60">
                            {navigationItems.map(([id, label]) => (
                                <a
                                    key={id}
                                    href={`#${id}`}
                                    className="block transition hover:text-lime-300"
                                >
                                    {label}
                                </a>
                            ))}
                        </nav>
                    </aside>

                    <div className="min-w-0 space-y-12">
                        <section id="problem">
                            <SectionTitle>Problem statement</SectionTitle>

                            <p className="mt-4 leading-8 text-white/65">
                                {document.problemStatement}
                            </p>
                        </section>

                        <section id="requirements">
                            <SectionTitle>Requirements</SectionTitle>

                            <div className="mt-5 grid gap-6 md:grid-cols-2">
                                <RequirementList
                                    title="Functional requirements"
                                    items={document.requirements.functional}
                                />

                                <RequirementList
                                    title="Non-functional requirements"
                                    items={document.requirements.nonFunctional}
                                />
                            </div>
                        </section>

                        <section id="capacity">
                            <SectionTitle>Capacity estimation</SectionTitle>

                            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-6">
                                <h3 className="font-semibold text-white">
                                    Assumptions
                                </h3>

                                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-white/60">
                                    {document.capacityEstimation.assumptions.map(
                                        (assumption, index) => (
                                            <li key={index}>{assumption}</li>
                                        ),
                                    )}
                                </ul>

                                <h3 className="mt-8 font-semibold text-white">
                                    Estimates
                                </h3>

                                <div className="mt-4 space-y-3">
                                    {document.capacityEstimation.estimates.map(
                                        (estimate, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-wrap justify-between gap-3 border-b border-white/10 pb-3 text-sm"
                                            >
                                                <span className="text-white/60">
                                                    {estimate.metric}
                                                </span>

                                                <span className="font-medium text-lime-300">
                                                    {estimate.value}
                                                </span>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        </section>

                        <section id="architecture">
                            <SectionTitle>Architecture</SectionTitle>

                            <p className="mt-4 leading-8 text-white/65">
                                {document.architecture.overview}
                            </p>

                            <h3 className="mt-8 font-semibold text-white">
                                Core components
                            </h3>

                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                {document.architecture.components.map(
                                    (component, index) => (
                                        <div
                                            key={index}
                                            className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
                                        >
                                            <h4 className="font-semibold text-lime-300">
                                                {component.name}
                                            </h4>

                                            <p className="mt-2 text-sm leading-7 text-white/60">
                                                {component.responsibility}
                                            </p>
                                        </div>
                                    ),
                                )}
                            </div>

                            <h3 className="mt-8 font-semibold text-white">
                                Data flow
                            </h3>

                            <ol className="mt-4 space-y-3">
                                {document.architecture.dataFlow.map(
                                    (step, index) => (
                                        <li
                                            key={index}
                                            className="flex gap-4 rounded-lg border border-white/10 p-4"
                                        >
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-xs font-bold text-lime-300">
                                                {index + 1}
                                            </span>

                                            <p className="text-sm leading-7 text-white/65">
                                                {step}
                                            </p>
                                        </li>
                                    ),
                                )}
                            </ol>
                        </section>

                        <section id="apis">
                            <SectionTitle>API design</SectionTitle>

                            <div className="mt-5 space-y-3">
                                {document.apiDesign.map((api, index) => (
                                    <div
                                        key={index}
                                        className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
                                    >
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="rounded-md bg-lime-400/10 px-3 py-1 font-mono text-xs font-bold text-lime-300">
                                                {api.method}
                                            </span>

                                            <code className="break-all text-sm text-white">
                                                {api.endpoint}
                                            </code>
                                        </div>

                                        <p className="mt-3 text-sm leading-7 text-white/55">
                                            {api.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section id="deep-dives">
                            <SectionTitle>Deep dives</SectionTitle>

                            <div className="mt-5 space-y-6">
                                {document.deepDives.map((section) => (
                                    <div
                                        key={section.id}
                                        id={section.id}
                                        className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
                                    >
                                        <h3 className="text-xl font-semibold text-white">
                                            {section.title}
                                        </h3>

                                        <p className="mt-4 whitespace-pre-line text-sm leading-8 text-white/65">
                                            {section.content}
                                        </p>

                                        {section.keyPoints.length > 0 && (
                                            <div className="mt-5">
                                                <h4 className="text-sm font-semibold text-lime-300">
                                                    Key points
                                                </h4>

                                                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-white/55">
                                                    {section.keyPoints.map(
                                                        (point, index) => (
                                                            <li key={index}>
                                                                {point}
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section id="tradeoffs">
                            <SectionTitle>Trade-offs and decisions</SectionTitle>

                            <div className="mt-5 space-y-4">
                                {document.tradeoffs.map((tradeoff, index) => (
                                    <div
                                        key={index}
                                        className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
                                    >
                                        <h3 className="font-semibold text-white">
                                            {tradeoff.decision}
                                        </h3>

                                        <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-white/40">
                                            Alternatives
                                        </h4>

                                        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-white/60">
                                            {tradeoff.alternatives.map(
                                                (alternative, i) => (
                                                    <li key={i}>
                                                        {alternative}
                                                    </li>
                                                ),
                                            )}
                                        </ul>

                                        <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-lime-300">
                                            Rationale
                                        </h4>

                                        <p className="mt-2 text-sm leading-7 text-white/60">
                                            {tradeoff.rationale}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section id="interview">
                            <SectionTitle>Interview questions</SectionTitle>

                            <div className="mt-5 space-y-4">
                                {document.interviewFollowUps.map(
                                    (item, index) => (
                                        <div
                                            key={index}
                                            className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-3">
                                                <span className="text-xs font-semibold text-lime-300">
                                                    QUESTION {index + 1}
                                                </span>

                                                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                                    {item.difficulty}
                                                </span>
                                            </div>

                                            <h3 className="mt-4 font-semibold text-white">
                                                {item.question}
                                            </h3>

                                            <p className="mt-4 whitespace-pre-line text-sm leading-8 text-white/60">
                                                {item.answer}
                                            </p>
                                        </div>
                                    ),
                                )}
                            </div>
                        </section>

                        <section id="references">
                            <SectionTitle>References</SectionTitle>

                            <div className="mt-5 space-y-3">
                                {document.references.map((reference, index) => (
                                    <a
                                        key={index}
                                        href={reference.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-lime-400/30"
                                    >
                                        <h3 className="font-medium text-lime-300">
                                            {reference.title}
                                        </h3>

                                        <p className="mt-2 break-all text-xs text-white/40">
                                            {reference.url}
                                        </p>

                                        <span className="mt-3 inline-block text-xs text-white/40">
                                            {reference.sourceType.replaceAll(
                                                "-",
                                                " ",
                                            )}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </section>

                        <footer className="border-t border-white/10 pt-8">
                            <p className="text-xs text-white/35">
                                Content provenance:{" "}
                                {document.provenance.origin}
                            </p>

                            <p className="mt-2 text-xs text-white/35">
                                Review status: {document.review.status}
                            </p>
                        </footer>
                    </div>
                </div>
            </article>
        </main>
    );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
        <h2 className="border-b border-white/10 pb-4 text-2xl font-bold tracking-tight text-white md:text-3xl">
            {children}
        </h2>
    );
}

interface RequirementItem {
    description: string;
    priority: "must-have" | "nice-to-have";
}

function RequirementList({
    title,
    items,
}: {
    title: string;
    items: RequirementItem[];
}) {
    return (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
            <h3 className="font-semibold text-white">{title}</h3>

            <ul className="mt-5 space-y-4">
                {items.map((item, index) => (
                    <li key={index} className="flex gap-3">
                        <span
                            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.priority === "must-have"
                                    ? "bg-lime-400"
                                    : "bg-white/30"
                                }`}
                        />

                        <div>
                            <p className="text-sm leading-7 text-white/65">
                                {item.description}
                            </p>

                            <span className="mt-1 inline-block text-[10px] uppercase tracking-wider text-white/35">
                                {item.priority.replaceAll("-", " ")}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
