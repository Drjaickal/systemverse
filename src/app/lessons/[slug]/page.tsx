
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllLessons, getLessonBySlug } from "@/content/lessons";
import { getDomainBySlug } from "@/content/domains";

interface LessonPageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return getAllLessons().map((lesson) => ({
        slug: lesson.slug,
    }));
}

export default async function LessonPage({ params }: LessonPageProps) {
    const { slug } = await params;
    const lesson = getLessonBySlug(slug);

    if (!lesson) {
        notFound();
    }

    const domain = getDomainBySlug(lesson.domain);

    if (!domain) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#080B12] px-6 py-20 text-white">
            <article className="mx-auto max-w-4xl">
                <Link
                    href={`/domains/${domain.slug}`}
                    className="text-sm text-white/60 hover:text-white"
                >
                    ← Back to {domain.title}
                </Link>

                <header className="mt-16">
                    <p className="text-sm uppercase tracking-[0.3em] text-lime-400">
                        {domain.title}
                    </p>

                    <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
                        {lesson.title}
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-white/60">
                        {lesson.description}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/60">
                        <span>{lesson.difficulty}</span>
                        <span>·</span>
                        <span>{lesson.estimatedMinutes} min read</span>
                    </div>
                </header>

                <section className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                    <h2 className="text-2xl font-semibold">
                        Lesson content
                    </h2>

                    <p className="mt-4 leading-7 text-white/60">
                        This lesson is part of the SystemVerse learning collection.
                        Its detailed explanation and interactive engineering
                        visualizations are being developed.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-2">
                        {lesson.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </section>
            </article>
        </main>
    );
}
