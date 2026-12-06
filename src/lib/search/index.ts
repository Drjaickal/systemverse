
import MiniSearch from "minisearch";
import { getAllLessons } from "@/content/lessons";
import { getAllDomains } from "@/content/domains";

export interface SearchDocument {
    id: string;
    slug: string;
    title: string;
    description: string;
    type: "lesson" | "domain";
    domain?: string;
    tags: string[];
}

export interface SearchResult extends SearchDocument {
    score: number;
    match: Record<string, string[]>;
}

function buildSearchDocuments(): SearchDocument[] {
    const lessonDocuments: SearchDocument[] = getAllLessons()
        .filter((lesson) => lesson.status === "published")
        .map((lesson) => ({
            id: `lesson:${lesson.slug}`,
            slug: lesson.slug,
            title: lesson.title,
            description: lesson.description,
            type: "lesson",
            domain: lesson.domain,
            tags: lesson.tags,
        }));

    const domainDocuments: SearchDocument[] = getAllDomains().map((domain) => ({
        id: `domain:${domain.slug}`,
        slug: domain.slug,
        title: domain.title,
        description: domain.description,
        type: "domain",
        tags: [],
    }));

    return [...lessonDocuments, ...domainDocuments];
}

const searchIndex = new MiniSearch<SearchDocument>({
    fields: ["title", "description", "domain", "tags"],
    storeFields: [
        "id",
        "slug",
        "title",
        "description",
        "type",
        "domain",
        "tags",
    ],
    searchOptions: {
        boost: {
            title: 3,
            tags: 2,
            domain: 1.5,
        },
        fuzzy: 0.2,
        prefix: true,
    },
});

searchIndex.addAll(buildSearchDocuments());

export function searchContent(query: string): SearchResult[] {
    const normalizedQuery = query.trim();

    if (!normalizedQuery) {
        return [];
    }

    return searchIndex.search(normalizedQuery, {
        combineWith: "AND",
    }).map((result) => ({
        id: String(result.id),
        slug: String(result.slug),
        title: String(result.title),
        description: String(result.description),
        type: result.type as "lesson" | "domain",
        ...(result.domain ? { domain: String(result.domain) } : {}),
        tags: Array.isArray(result.tags)
            ? result.tags.map(String)
            : [],
        score: result.score,
        match: result.match,
    }));
}
