
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllDomains, getDomainBySlug } from "@/content/domains";
import { getLessonsByDomain } from "@/content/lessons";

interface DomainPageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return getAllDomains().map((domain) => ({
        slug: domain.slug,
    }));
}

export default async function DomainPage({ params }: DomainPageProps) {
    const { slug } = await params;
    const domain = getDomainBySlug(slug);

    if (!domain) {
        notFound();
    }

    const domainLessons = getLessonsByDomain(slug);

    return (
        <main className="min-h-screen bg-[#080B12] px-6 py-20 text-white">
            <div className="mx-auto max-w-5xl">
                <Link href="/" className="text-sm text-white/60 hover:text-white">
                    ← Back to SystemVerse
                </Link>

                <div className="mt-16 max-w-3xl">
                    <p className="text-sm uppercase tracking-[0.3em] text-lime-400">
                        Engineering Domain
                    </p>

                    <h1 className="mt-5 text-5xl font-semibold tracking-tight">
                        {domain.title}
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-white/60">
                        {domain.description}
                    </p>
                </div>

                <section className="mt-16">
                    <h2 className="text-2xl font-semibold">Explore lessons</h2>

                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                        {domainLessons.map((lesson) => (
                            <Link
                                key={lesson.slug}
                                href={`/lessons/${lesson.slug}`}
                                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-lime-400/50"
                            >
                                <p className="text-xs uppercase tracking-widest text-lime-400">
                                    {lesson.difficulty} · {lesson.estimatedMinutes} min
                                </p>

                                <h3 className="mt-4 text-xl font-medium">
                                    {lesson.title}
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-white/60">
                                    {lesson.description}
                                </p>

                                <span className="mt-6 inline-block text-sm text-lime-400">
                                    Explore lesson →
                                </span>
                            </Link>
                        ))}
                    </div>

                    {domainLessons.length === 0 && (
                        <p className="mt-6 text-white/50">
                            Lessons are coming soon.
                        </p>
                    )}
                </section>
            </div>
        </main>
    );
}
