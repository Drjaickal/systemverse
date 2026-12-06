
import { validateDomain, type Domain } from "@/lib/content/schema";

const rawDomains = [
    {
        slug: "computer-science",
        title: "Computer Science",
        description: "Programming foundations, algorithms, data structures and computational thinking.",
        icon: "binary",
        accent: "#A3E635",
        order: 1,
        featured: true,
    },
    {
        slug: "operating-systems",
        title: "Operating Systems",
        description: "Processes, threads, scheduling, memory management and operating system internals.",
        icon: "cpu",
        accent: "#60A5FA",
        order: 2,
        featured: true,
    },
    {
        slug: "networking",
        title: "Computer Networking",
        description: "Internet protocols, DNS, HTTP, TCP/IP, routing and network architecture.",
        icon: "network",
        accent: "#38BDF8",
        order: 3,
        featured: true,
    },
    {
        slug: "databases",
        title: "Databases",
        description: "Relational databases, NoSQL, indexing, transactions and storage engines.",
        icon: "database",
        accent: "#C084FC",
        order: 4,
        featured: true,
    },
    {
        slug: "backend-engineering",
        title: "Backend Engineering",
        description: "APIs, authentication, server architecture, queues and backend infrastructure.",
        icon: "server",
        accent: "#FB923C",
        order: 5,
        featured: true,
    },
    {
        slug: "frontend-engineering",
        title: "Frontend Engineering",
        description: "Browsers, rendering, JavaScript, React, UI architecture and web performance.",
        icon: "monitor",
        accent: "#F472B6",
        order: 6,
        featured: false,
    },
    {
        slug: "system-design",
        title: "System Design",
        description: "High-level design, low-level design, distributed systems and architecture tradeoffs.",
        icon: "workflow",
        accent: "#FACC15",
        order: 7,
        featured: true,
    },
    {
        slug: "cloud-computing",
        title: "Cloud Computing",
        description: "Cloud infrastructure, compute, networking, storage and managed services.",
        icon: "cloud",
        accent: "#22D3EE",
        order: 8,
        featured: false,
    },
    {
        slug: "devops-infrastructure",
        title: "DevOps & Infrastructure",
        description: "Containers, Kubernetes, CI/CD, observability and infrastructure automation.",
        icon: "container",
        accent: "#34D399",
        order: 9,
        featured: false,
    },
    {
        slug: "cybersecurity",
        title: "Cybersecurity",
        description: "Cryptography, application security, vulnerabilities and defensive engineering.",
        icon: "shield",
        accent: "#FB7185",
        order: 10,
        featured: false,
    },
    {
        slug: "ai-machine-learning",
        title: "AI & Machine Learning",
        description: "Machine learning, neural networks, LLMs, RAG and intelligent agents.",
        icon: "brain",
        accent: "#A78BFA",
        order: 11,
        featured: true,
    },
    {
        slug: "hardware-architecture",
        title: "Hardware & Architecture",
        description: "CPU, GPU, memory, storage, instruction sets and computer architecture.",
        icon: "circuit-board",
        accent: "#94A3B8",
        order: 12,
        featured: false,
    },
] satisfies Array<Parameters<typeof validateDomain>[0]>;

export const domains: Domain[] = rawDomains.map(validateDomain);

export function getAllDomains(): Domain[] {
    return [...domains].sort((a, b) => a.order - b.order);
}

export function getFeaturedDomains(): Domain[] {
    return getAllDomains().filter((domain) => domain.featured);
}

export function getDomainBySlug(slug: string): Domain | undefined {
    return domains.find((domain) => domain.slug === slug);
}
