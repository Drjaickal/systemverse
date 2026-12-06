
"use client";

import Link from "next/link";
import { Search, ArrowUpRight, BookOpen, Layers3, X } from "lucide-react";
import {
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import { searchContent } from "@/lib/search";

export default function GlobalSearch() {
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const results = useMemo(() => {
        if (!query.trim()) return [];
        return searchContent(query).slice(0, 8);
    }, [query]);

    useEffect(() => {
        function handleKeyboard(event: KeyboardEvent) {
            const isShortcut =
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k";

            if (isShortcut) {
                event.preventDefault();
                setIsOpen(true);
                inputRef.current?.focus();
            }

            if (event.key === "Escape") {
                setIsOpen(false);
                inputRef.current?.blur();
            }
        }

        window.addEventListener("keydown", handleKeyboard);

        return () => {
            window.removeEventListener("keydown", handleKeyboard);
        };
    }, []);

    function closeSearch() {
        setIsOpen(false);
        setQuery("");
        inputRef.current?.blur();
    }

    return (
        <div className="relative z-30 w-full">
            <div
                className={`search-bar ${isOpen ? "search-bar-active" : ""
                    }`}
            >
                <Search size={19} aria-hidden="true" />

                <input
                    ref={inputRef}
                    type="search"
                    value={query}
                    onFocus={() => setIsOpen(true)}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setIsOpen(true);
                    }}
                    placeholder="Search lessons, systems, concepts..."
                    aria-label="Search all SystemVerse content"
                    aria-controls="global-search-results"
                    aria-describedby="global-search-help"
                    autoComplete="off"
                />
                <span id="global-search-help" className="sr-only">
                    Search results appear below as links. Press Tab to navigate
                    through results, or Escape to close the search.
                </span>

                {query ? (
                    <button
                        type="button"
                        onClick={closeSearch}
                        aria-label="Clear search"
                        className="text-white/50 transition hover:text-white"
                    >
                        <X size={17} />
                    </button>
                ) : (
                    <kbd>CTRL K</kbd>
                )}
            </div>

            {isOpen && query.trim().length > 0 && (
                <div
                    id="global-search-results"
                    className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#10140f] shadow-2xl"
                >
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                            Search results
                        </span>

                        <button
                            type="button"
                            onClick={closeSearch}
                            className="text-xs text-white/40 transition hover:text-white"
                        >
                            Close
                        </button>
                    </div>

                    {results.length > 0 ? (
                        <div className="max-h-[420px] overflow-y-auto p-2">
                            {results.map((result) => {
                                const href =
                                    result.type === "lesson"
                                        ? `/lessons/${result.slug}`
                                        : `/domains/${result.slug}`;

                                const Icon =
                                    result.type === "lesson"
                                        ? BookOpen
                                        : Layers3;

                                return (
                                    <Link
                                        key={result.id}
                                        href={href}
                                        onClick={closeSearch}
                                        className="group flex items-start gap-3 rounded-lg px-3 py-3 transition hover:bg-white/[0.06]"
                                    >
                                        <span className="mt-1 text-lime-400">
                                            <Icon size={17} />
                                        </span>

                                        <span className="min-w-0 flex-1">
                                            <span className="block text-sm font-medium text-white transition group-hover:text-lime-300">
                                                {result.title}
                                            </span>

                                            <span className="mt-1 block text-xs leading-5 text-white/45">
                                                {result.description}
                                            </span>

                                            <span className="mt-2 block text-[10px] uppercase tracking-wider text-lime-400/70">
                                                {result.type}
                                                {result.domain
                                                    ? ` · ${result.domain.replaceAll("-", " ")}`
                                                    : ""}
                                            </span>
                                        </span>

                                        <ArrowUpRight
                                            size={15}
                                            className="mt-1 shrink-0 text-white/30 transition group-hover:text-lime-400"
                                        />
                                    </Link>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="px-5 py-8 text-center">
                            <Search
                                size={22}
                                className="mx-auto mb-3 text-white/25"
                            />

                            <p className="text-sm text-white/70">
                                No matching content found.
                            </p>

                            <p className="mt-2 text-xs text-white/40">
                                Try another keyword or concept.
                            </p>
                        </div>
                    )}

                    <div className="border-t border-white/10 px-4 py-2">
                        <p className="text-[10px] text-white/30">
                            Search across published lessons and knowledge domains
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
