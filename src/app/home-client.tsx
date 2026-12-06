
"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Blocks,
  BookOpen,
  BrainCircuit,
  Cloud,
  Database,
  Globe2,
  Layers3,
  Menu,
  Network,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import type { Domain, Lesson } from "@/lib/content/schema";

interface HomeClientProps {
  domains: Domain[];
  lessons: Lesson[];
}

const domainIcons: Record<string, LucideIcon> = {
  "computer-science": Blocks,
  "operating-systems": Blocks,
  networking: Globe2,
  databases: Database,
  "backend-engineering": Layers3,
  "frontend-engineering": Globe2,
  "system-design": Network,
  "cloud-computing": Cloud,
  "devops-infrastructure": Cloud,
  cybersecurity: ShieldCheck,
  "ai-machine-learning": BrainCircuit,
  "hardware-architecture": Atom,
};

const domainColors: Record<string, string> = {
  "computer-science": "lime",
  "operating-systems": "purple",
  networking: "blue",
  databases: "orange",
  "backend-engineering": "blue",
  "frontend-engineering": "lime",
  "system-design": "lime",
  "cloud-computing": "blue",
  "devops-infrastructure": "purple",
  cybersecurity: "lime",
  "ai-machine-learning": "purple",
  "hardware-architecture": "orange",
};

const systemNodes = [
  {
    name: "CLIENT",
    sub: "Your device",
    className: "node-client",
  },
  {
    name: "GATEWAY",
    sub: "Entry point",
    className: "node-gateway",
  },
  {
    name: "SERVICES",
    sub: "Application logic",
    className: "node-services",
  },
  {
    name: "DATABASE",
    sub: "Persistent data",
    className: "node-database",
  },
];

export default function HomeClient({
  domains,
  lessons,
}: HomeClientProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);

  // Build domain cards from the content directory.
  const categories = useMemo(
    () =>
      domains.map((domain) => {
        const publishedCount = lessons.filter(
          (lesson) =>
            lesson.domain === domain.slug &&
            lesson.status === "published",
        ).length;

        return {
          slug: domain.slug,
          name: domain.title,
          count: publishedCount,
          icon: domainIcons[domain.slug] ?? Blocks,
          color: domainColors[domain.slug] ?? "blue",
        };
      }),
    [domains, lessons],
  );

  // Build featured explorations from published lessons.
  const explorations = useMemo(
    () =>
      lessons
        .filter(
          (lesson) =>
            lesson.status === "published" && lesson.featured,
        )
        .map((lesson, index) => {
          const domain = domains.find(
            (item) => item.slug === lesson.domain,
          );

          return {
            number: String(index + 1).padStart(2, "0"),
            slug: lesson.slug,
            type: domain?.title ?? lesson.domain,
            title: lesson.title,
            description: lesson.description,
            tags: lesson.tags,
            color: domainColors[lesson.domain] ?? "blue",
            time: `${lesson.estimatedMinutes} min`,
          };
        }),
    [domains, lessons],
  );

  // Search domains.
  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return categories.filter((category) =>
      category.name.toLowerCase().includes(normalizedQuery),
    );
  }, [categories, query]);

  // Search and filter featured lessons.
  const filteredExplorations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return explorations.filter((item) => {
      const searchableContent = [
        item.title,
        item.description,
        item.type,
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();

      const matchesQuery =
        normalizedQuery.length === 0 ||
        searchableContent.includes(normalizedQuery);

      const matchesCategory =
        activeCategory === "All" ||
        item.type === activeCategory;

      return matchesQuery && matchesCategory;
    });
  }, [explorations, query, activeCategory]);

  // Generate filters from the available featured lessons.
  const filterOptions = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(explorations.map((item) => item.type)),
      ),
    ],
    [explorations],
  );

  const publishedLessonCount = lessons.filter(
    (lesson) => lesson.status === "published",
  ).length;

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        AN OPEN-SOURCE ENGINEERING KNOWLEDGE UNIVERSE
        <ArrowUpRight size={13} />
      </div>

      <header className="site-header">
        <Link href="/" className="brand" aria-label="SystemVerse home">
          <span className="brand-mark">
            <Atom size={22} strokeWidth={1.8} />
          </span>
          <span>
            SYSTEM<span className="brand-light">VERSE</span>
          </span>
        </Link>

        <nav className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#explore" onClick={() => setMobileMenu(false)}>
            Explore
          </a>

          <a href="#domains" onClick={() => setMobileMenu(false)}>
            Knowledge domains
          </a>

          <a href="#about" onClick={() => setMobileMenu(false)}>
            About
          </a>

          <a
            href="https://github.com/Drjaickal/systemverse"
            target="_blank"
            rel="noreferrer"
            onClick={() => setMobileMenu(false)}
          >
            GitHub <ArrowUpRight size={13} />
          </a>
        </nav>

        <a href="#explore" className="header-cta">
          Start exploring <ArrowRight size={15} />
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="about">
        <div className="hero-grid" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            UNDERSTAND THE SYSTEMS THAT SHAPE OUR WORLD
          </div>

          <h1>
            The world
            <br />
            behind every
            <br />
            <span className="hero-highlight">
              click<span className="hero-period">.</span>
            </span>
          </h1>

          <p className="hero-description">
            Every app has a story. Every click triggers a system.
            Explore the engineering behind the technology we use
            every day — one visual explanation at a time.
          </p>

          <div className="hero-actions">
            <a href="#explore" className="button-primary">
              Explore the universe <ArrowUpRight size={17} />
            </a>

            <a href="#domains" className="button-secondary">
              Discover domains <ArrowDownRight size={16} />
            </a>
          </div>

          <div className="hero-proof">
            <div className="proof-avatars">
              <span>H</span>
              <span>D</span>
              <span>N</span>
              <span>AI</span>
            </div>

            <div>
              <strong>Built for curious minds.</strong>
              <span>Open knowledge. No sign-up. No barriers.</span>
            </div>
          </div>
        </div>

        <div
          className="hero-visual"
          aria-label="Illustration of an interconnected software system"
        >
          <div className="visual-topline">
            <span>
              <span className="live-dot" /> SYSTEM MAP / 001
            </span>
            <span>INTERACTIVE WORLD</span>
          </div>

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div className="visual-core">
            <div className="core-ring">
              <div className="core-inner">
                <Atom size={48} strokeWidth={1.1} />
              </div>
            </div>

            <span className="core-label">THE DIGITAL UNIVERSE</span>
          </div>

          {systemNodes.map((node) => (
            <div
              key={node.name}
              className={`system-node ${node.className}`}
            >
              <span className="node-indicator" />

              <div>
                <strong>{node.name}</strong>
                <small>{node.sub}</small>
              </div>
            </div>
          ))}

          <svg
            className="connection-lines"
            viewBox="0 0 600 500"
            fill="none"
          >
            <path d="M90 130 L240 225 L450 130" />
            <path d="M240 225 L450 350" />
            <path d="M90 130 L150 350 L450 350" />
            <circle cx="240" cy="225" r="4" />
            <circle cx="90" cy="130" r="3" />
            <circle cx="450" cy="130" r="3" />
            <circle cx="450" cy="350" r="3" />
          </svg>

          <div className="visual-caption">
            <span>01 — 04</span>
            <span>EVERYTHING IS CONNECTED.</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line" />
          <span>01 / THE BEGINNING</span>
        </div>
      </section>

      {/* LIVE CONTENT STATISTICS */}
      <section className="stats-strip">
        <div>
          <strong>{domains.length}</strong>
          <span>Knowledge domains</span>
        </div>

        <div>
          <strong>{publishedLessonCount}</strong>
          <span>Published lessons</span>
        </div>

        <div>
          <strong>100<span>%</span></strong>
          <span>Open knowledge vision</span>
        </div>

        <div>
          <strong>0</strong>
          <span>Sign-ups required</span>
        </div>
      </section>

      {/* KNOWLEDGE DOMAINS */}
      <section className="section domains-section" id="domains">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" />
              MAP YOUR KNOWLEDGE
            </div>

            <h2>
              Explore the <span>universe.</span>
            </h2>

            <p>
              From the smallest instruction to systems serving millions.
              Find the connections between them all.
            </p>
          </div>

          <span className="section-index">01 — DOMAINS</span>
        </div>

        <div className="search-bar">
          <Search size={19} />

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search systems, concepts, technologies..."
            aria-label="Search knowledge domains and explorations"
          />

          <kbd>SEARCH</kbd>
        </div>

        <div className="domain-grid">
          {filteredCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <Link
                href={`/domains/${category.slug}`}
                key={category.slug}
                className={`domain-card accent-${category.color}`}
              >
                <div className="domain-card-top">
                  <span className="domain-icon">
                    <Icon size={22} />
                  </span>

                  <span className="domain-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h3>{category.name}</h3>

                  <p>
                    {category.count} published{" "}
                    {category.count === 1 ? "lesson" : "lessons"}
                  </p>
                </div>

                <ArrowUpRight
                  className="domain-arrow"
                  size={18}
                />
              </Link>
            );
          })}

          {filteredCategories.length === 0 && (
            <p className="empty-state">
              No matching domains. Try another search.
            </p>
          )}
        </div>
      </section>

      {/* FEATURED LESSONS */}
      <section className="featured-section" id="explore">
        <div className="section">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                LEARN BY EXPLORING
              </div>

              <h2>
                Engineering, <span>unfolded.</span>
              </h2>

              <p>
                Real-world problems. Visual explanations.
                Engineering that makes sense.
              </p>
            </div>

            <span className="section-index">02 — FIELD NOTES</span>
          </div>

          <div className="filter-row">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                className={`filter-chip ${activeCategory === filter ? "active" : ""
                  }`}
                onClick={() => setActiveCategory(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="exploration-grid">
            {filteredExplorations.map((item) => (
              <Link
                href={`/lessons/${item.slug}`}
                className={`exploration-card accent-${item.color}`}
                key={item.slug}
              >
                <div className="exploration-meta">
                  <span>{item.type.toUpperCase()}</span>
                  <span>/{item.number}</span>
                </div>

                <div className="exploration-art">
                  <div className="art-grid" />
                  <div className="art-orbit art-orbit-a" />
                  <div className="art-orbit art-orbit-b" />

                  <div className="art-center">
                    <Network size={36} />
                  </div>

                  <span className="art-tag">
                    SYSTEM / {item.number}
                  </span>
                </div>

                <div className="exploration-body">
                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="tag-row">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="exploration-footer">
                    <span>
                      <BookOpen size={14} /> {item.time} read
                    </span>

                    <span className="coming-soon">
                      OPEN OVERVIEW
                    </span>
                  </div>
                </div>
              </Link>
            ))}

            {filteredExplorations.length === 0 && (
              <p className="empty-state">
                No published explorations match this filter yet.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="manifesto">
        <div className="manifesto-glow" />

        <div className="eyebrow">
          <span className="eyebrow-line" />
          OUR PHILOSOPHY
        </div>

        <h2>
          Don&apos;t just use
          <br />
          technology.
          <br />
          <span>Understand it.</span>
        </h2>

        <p>
          Behind every tap, every transaction, every stream and every search
          lies an extraordinary world of engineering. Let&apos;s make that
          world understandable to everyone.
        </p>

        <a href="#domains" className="button-primary">
          Enter SystemVerse <ArrowUpRight size={17} />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <Atom size={20} />
          </span>

          <span>
            SYSTEM<span className="brand-light">VERSE</span>
          </span>
        </Link>

        <span>THE WORLD BEHIND EVERY CLICK.</span>

        <a
          href="https://github.com/Drjaickal/systemverse"
          target="_blank"
          rel="noreferrer"
        >
          OPEN SOURCE <ArrowUpRight size={13} />
        </a>

        <span>© 2026 SYSTEMVERSE</span>
      </footer>
    </main>
  );
}
