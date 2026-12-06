
import type { LessonContent, LessonBlock } from "@/lib/content/lesson-content-schema";

function ContentBlock({ block }: { block: LessonBlock }) {
    switch (block.type) {
        case "text":
            return (
                <p className="text-[15px] leading-8 text-white/70">
                    {block.content}
                </p>
            );

        case "heading": {
            const className =
                "font-semibold tracking-tight text-white " +
                (block.level === 2 ? "mt-12 text-2xl" : "mt-8 text-xl");

            if (block.level === 2) {
                return <h2 className={className}>{block.content}</h2>;
            }

            return <h3 className={className}>{block.content}</h3>;
        }

        case "list": {
            const List = block.ordered ? "ol" : "ul";

            return (
                <List
                    className={
                        block.ordered
                            ? "list-decimal space-y-3 pl-6 text-white/70"
                            : "list-disc space-y-3 pl-6 text-white/70"
                    }
                >
                    {block.items.map((item, index) => (
                        <li key={`${index}-${item.slice(0, 24)}`} className="leading-7">
                            {item}
                        </li>
                    ))}
                </List>
            );
        }

        case "code":
            return (
                <figure className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
                    {block.caption && (
                        <figcaption className="border-b border-white/10 px-4 py-3 text-xs text-white/50">
                            {block.caption}
                        </figcaption>
                    )}
                    <pre className="overflow-x-auto p-5 text-sm leading-7 text-emerald-200">
                        <code className={`language-${block.language}`}>
                            {block.code}
                        </code>
                    </pre>
                </figure>
            );

        case "callout": {
            const toneClasses = {
                info: "border-sky-400/30 bg-sky-400/[0.06]",
                warning: "border-amber-400/30 bg-amber-400/[0.06]",
                success: "border-emerald-400/30 bg-emerald-400/[0.06]",
            };

            return (
                <aside className={`rounded-xl border p-5 ${toneClasses[block.tone]}`}>
                    <h4 className="font-semibold text-white">{block.title}</h4>
                    <p className="mt-2 text-sm leading-7 text-white/70">
                        {block.content}
                    </p>
                </aside>
            );
        }
    }
}

export default function LessonContentRenderer({
    content,
}: {
    content: LessonContent;
}) {
    return (
        <div className="space-y-7">
            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                    Overview
                </p>
                <p className="mt-4 leading-8 text-white/75">
                    {content.overview}
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-white">
                    What you will learn
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-6 text-white/70">
                    {content.learningObjectives.map((objective) => (
                        <li key={objective}>{objective}</li>
                    ))}
                </ul>
            </section>

            {content.sections.map((section) => (
                <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 space-y-6"
                >
                    <h2 className="text-2xl font-semibold text-white">
                        {section.title}
                    </h2>
                    {section.blocks.map((block, index) => (
                        <ContentBlock
                            key={`${section.id}-${index}`}
                            block={block}
                        />
                    ))}
                </section>
            ))}

            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h2 className="text-xl font-semibold text-white">
                    {content.realWorldScenario.title}
                </h2>
                <p className="mt-3 leading-8 text-white/70">
                    {content.realWorldScenario.description}
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-white">
                    Interview questions
                </h2>
                <div className="mt-5 space-y-5">
                    {content.interviewQuestions.map((item, index) => (
                        <article
                            key={`${index}-${item.question}`}
                            className="rounded-xl border border-white/10 p-5"
                        >
                            <p className="text-xs uppercase tracking-wider text-emerald-300">
                                {item.difficulty}
                            </p>
                            <h3 className="mt-2 font-medium text-white">
                                {item.question}
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-white/65">
                                {item.answer}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            {content.references.length > 0 && (
                <section>
                    <h2 className="text-xl font-semibold text-white">
                        Further reading
                    </h2>
                    <ul className="mt-4 space-y-3">
                        {content.references.map((reference) => (
                            <li key={reference.url}>
                                <a
                                    href={reference.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-emerald-300 underline decoration-white/20 underline-offset-4 hover:text-emerald-200"
                                >
                                    {reference.title}
                                </a>
                                <span className="ml-2 text-xs text-white/40">
                                    {reference.sourceType.replaceAll("-", " ")}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
}
