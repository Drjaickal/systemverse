
"use client";

import { useEffect, useState } from "react";

export interface LessonNavItem {
    id: string;
    title: string;
}

export default function LessonNavigation({
    items,
}: {
    items: LessonNavItem[];
}) {
    const [activeId, setActiveId] = useState(items[0]?.id ?? "");

    useEffect(() => {
        const elements = items
            .map((item) => document.getElementById(item.id))
            .filter((element): element is HTMLElement => element !== null);

        if (!elements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            a.boundingClientRect.top -
                            b.boundingClientRect.top,
                    );

                if (visible[0]) {
                    setActiveId(visible[0].target.id);
                }
            },
            {
                rootMargin: "-15% 0px -70% 0px",
                threshold: 0,
            },
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, [items]);

    const links = items.map((item) => {
        const active = activeId === item.id;

        return (
            <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                aria-current={active ? "location" : undefined}
                className={`block border-l-2 py-2 pl-4 text-sm transition-colors ${active
                        ? "border-lime-400 text-lime-300"
                        : "border-white/10 text-white/50 hover:border-white/40 hover:text-white"
                    }`}
            >
                {item.title}
            </a>
        );
    });

    return (
        <>
            {/* Mobile navigation */}
            <details className="mb-8 rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:hidden">
                <summary className="cursor-pointer list-none font-medium text-white">
                    <span>On this page</span>
                    <span className="float-right text-lime-400">⌄</span>
                </summary>

                <nav
                    aria-label="Mobile lesson navigation"
                    className="mt-4 space-y-1"
                >
                    {links}
                </nav>
            </details>

            {/* Desktop navigation */}
            <nav
                aria-label="On this page"
                className="hidden space-y-2 lg:block"
            >
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                    On this page
                </p>

                {links}
            </nav>
        </>
    );
}
