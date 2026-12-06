
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getAllLessons, getLessonBySlug } from "@/content/lessons";
import { getDomainBySlug } from "@/content/domains";
import { getLessonDocument } from "@/content/lesson-documents";

import LessonContentRenderer from "@/components/lessons/LessonContentRenderer";
import LessonNavigation from "@/components/lessons/LessonNavigation";

import { getSimulationById } from "@/lib/simulation/registry";

interface LessonPageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return getAllLessons().map((lesson) => ({
        slug: lesson.slug,
    }));
}

export default function LessonPage({ params }: LessonPageProps) {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-[#080B12] px-6 py-20 text-white">
                    <div className="mx-auto max-w-7xl text-white/60">
                        Loading lesson...
                    </div>
                </main>
            }
        >
            <LessonPageContent params={params} />
        </Suspense>
    );
}

async function LessonPageContent({ params }: LessonPageProps) {
    const { slug } = await params;

    const lesson = getLessonBySlug(slug);

    if (!lesson) {
        notFound();
    }

    const domain = getDomainBySlug(lesson.domain);

    if (!domain) {
        notFound();
    }

    const document = getLessonDocument(slug);

    const simulationId = document?.content.simulationId;

    const simulation = simulationId
        ? getSimulationById(simulationId)
        : undefined;

    const SimulationComponent = simulation?.Component;

    const navigationItems = document
        ? [
            { id: "overview", title: "Overview" },
            {
                id: "learning-objectives",
                title: "What you'll learn",
            },
            ...document.content.sections.map((section) => ({
                id: section.id,
                title: section.title,
            })),
            {
                id: "real-world-scenario",
                title: "Real-world scenario",
            },
            {
                id: "interview-questions",
                title: "Interview questions",
            },
            ...(document.content.references.length > 0
                ? [{ id: "references", title: "Further reading" }]
                : []),
            ...(simulation
                ? [
                    {
                        id: "interactive-simulation",
                        title: "Interactive simulation",
                    },
                ]
                : []),
        ]
        : [];

    return (
        <main className="min-h-screen bg-[#080B12] px-6 py-12 text-white md:px-10 md:py-16">
            <article className="mx-auto max-w-7xl">
                <Link
                    href={`/domains/${domain.slug}`}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                >
                    ← Back to {domain.title}
                </Link>

                {/* Lesson header */}
                <header className="mt-14 max-w-4xl">
                    <p className="text-sm uppercase tracking-[0.3em] text-lime-400">
                        {domain.title}
                    </p>

                    <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
                        {lesson.title}
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-white/60">
                        {lesson.description}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/60">
                        <span className="capitalize">
                            {lesson.difficulty}
                        </span>

                        <span aria-hidden="true">•</span>

                        <span>{lesson.estimatedMinutes} min read</span>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {lesson.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </header>

                {/* Lesson document */}
                {document ? (
                    <div className="mt-14">
                        {/* AI content disclosure */}
                        {document.provenance.origin === "ai-generated" && (
                            <div className="mb-8 rounded-xl border border-amber-400/30 bg-amber-400/[0.06] p-4 text-sm text-amber-200">
                                AI-generated content · Not independently
                                verified
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
                            {/* Responsive lesson navigation */}
                            <aside className="min-w-0">
                                <div className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                                    <LessonNavigation
                                        items={navigationItems}
                                    />
                                </div>
                            </aside>

                            {/* Main lesson content */}
                            <div className="min-w-0 max-w-4xl space-y-14">
                                <LessonContentRenderer
                                    content={document.content}
                                />

                                {/* Registered simulation */}
                                {SimulationComponent && (
                                    <section
                                        id="interactive-simulation"
                                        className="scroll-mt-28"
                                    >
                                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-lime-400">
                                            Interactive simulation
                                        </p>

                                        <SimulationComponent />
                                    </section>
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Fallback when lesson document is unavailable */
                    <section className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                        <h2 className="text-2xl font-semibold">
                            Lesson content
                        </h2>

                        <p className="mt-4 leading-7 text-white/60">
                            This lesson is part of the SystemVerse learning
                            collection. Its detailed explanation and
                            interactive engineering visualizations are being
                            developed.
                        </p>
                    </section>
                )}
            </article>
        </main>
    );
}
