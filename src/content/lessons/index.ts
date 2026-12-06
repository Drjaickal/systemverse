
import { validateLesson, type Lesson } from "@/lib/content/schema";

const rawLessons = [
    {
        slug: "what-happens-when-you-type-a-url",
        domain: "networking",
        title: "What Happens When You Type a URL?",
        description:
            "Follow a browser request through DNS, TCP, TLS, HTTP, servers and rendering.",
        difficulty: "beginner",
        estimatedMinutes: 15,
        tags: ["browser", "dns", "http", "tcp", "tls"],
        status: "published",
        featured: true,
        order: 1,
    },
    {
        slug: "how-operating-systems-manage-processes",
        domain: "operating-systems",
        title: "How Operating Systems Manage Processes",
        description:
            "Understand processes, threads, scheduling, context switching and CPU execution.",
        difficulty: "beginner",
        estimatedMinutes: 18,
        tags: ["processes", "threads", "scheduling", "cpu"],
        status: "published",
        featured: true,
        order: 2,
    },
    {
        slug: "how-databases-execute-queries",
        domain: "databases",
        title: "How Databases Execute Queries",
        description:
            "Explore query parsing, planning, indexes, execution engines and result delivery.",
        difficulty: "intermediate",
        estimatedMinutes: 20,
        tags: ["sql", "query-planner", "indexing", "database"],
        status: "published",
        featured: true,
        order: 3,
    },
    {
        slug: "how-a-flash-sale-handles-concurrency",
        domain: "system-design",
        title: "How a Flash Sale Handles Thousands of Requests",
        description:
            "Explore race conditions, atomic operations, transactions, idempotency and queues.",
        difficulty: "advanced",
        estimatedMinutes: 25,
        tags: ["concurrency", "race-condition", "transactions", "queues"],
        status: "published",
        featured: true,
        order: 4,
    },
    {
        slug: "how-apis-handle-authentication",
        domain: "backend-engineering",
        title: "How APIs Handle Authentication",
        description:
            "Understand credentials, sessions, tokens, authorization and secure API requests.",
        difficulty: "intermediate",
        estimatedMinutes: 18,
        tags: ["api", "authentication", "sessions", "security"],
        status: "published",
        featured: false,
        order: 5,
    },
    {
        slug: "how-a-cpu-executes-instructions",
        domain: "hardware-architecture",
        title: "How a CPU Executes Instructions",
        description:
            "Follow the fetch, decode and execute cycle through registers, ALUs and memory.",
        difficulty: "beginner",
        estimatedMinutes: 16,
        tags: ["cpu", "registers", "alu", "instructions"],
        status: "published",
        featured: false,
        order: 6,
    },
] satisfies Array<Parameters<typeof validateLesson>[0]>;

export const lessons: Lesson[] = rawLessons.map(validateLesson);

export function getAllLessons(): Lesson[] {
    return [...lessons].sort((a, b) => a.order - b.order);
}

export function getFeaturedLessons(): Lesson[] {
    return getAllLessons().filter((lesson) => lesson.featured);
}

export function getLessonsByDomain(domainSlug: string): Lesson[] {
    return getAllLessons().filter(
        (lesson) => lesson.domain === domainSlug,
    );
}

export function getLessonBySlug(slug: string): Lesson | undefined {
    return lessons.find((lesson) => lesson.slug === slug);
}
