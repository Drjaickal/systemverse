"use client";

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

const categories = [
  { name: "System Design", count: "100+", icon: Layers3, color: "lime" },
  { name: "Distributed Systems", count: "40+", icon: Network, color: "blue" },
  { name: "Operating Systems", count: "30+", icon: Blocks, color: "purple" },
  { name: "Databases", count: "35+", icon: Database, color: "orange" },
  { name: "Cloud & Infrastructure", count: "50+", icon: Cloud, color: "blue" },
  { name: "Cybersecurity", count: "25+", icon: ShieldCheck, color: "lime" },
  { name: "AI & Machine Learning", count: "40+", icon: BrainCircuit, color: "purple" },
  { name: "Computer Networks", count: "30+", icon: Globe2, color: "orange" },
];

const explorations = [
  {
    number: "01",
    type: "SYSTEM DESIGN",
    title: "What happens when millions of people buy the same product?",
    description:
      "Explore flash sales, race conditions, distributed locks, transactions and payment consistency.",
    tags: ["Concurrency", "Databases", "Scale"],
    color: "lime",
    time: "18 min",
  },
  {
    number: "02",
    type: "COMPUTER NETWORKS",
    title: "How does the internet find the right server?",
    description:
      "Follow a request through DNS resolution, routing, TCP, TLS and load balancing.",
    tags: ["DNS", "TCP/IP", "Networking"],
    color: "blue",
    time: "12 min",
  },
  {
    number: "03",
    type: "DISTRIBUTED SYSTEMS",
    title: "What happens when a database suddenly disappears?",
    description:
      "Understand failure detection, replication, failover, recovery and consistency trade-offs.",
    tags: ["Reliability", "Recovery", "HA"],
    color: "purple",
    time: "20 min",
  },
];

const systemNodes = [
  { name: "CLIENT", sub: "Your device", className: "node-client" },
  { name: "GATEWAY", sub: "Entry point", className: "node-gateway" },
  { name: "SERVICES", sub: "Application logic", className: "node-services" },
  { name: "DATABASE", sub: "Persistent data", className: "node-database" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      category.name.toLowerCase().includes(query.toLowerCase()),
    );
  }, [query]);

  const filteredExplorations = useMemo(() => {
    return explorations.filter((item) => {
      const matchesQuery =
        `${item.title} ${item.description} ${item.type} ${item.tags.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        item.type.toLowerCase().includes(activeCategory.toLowerCase());

      return matchesQuery && matchesCategory;
    });
  }, [query, activeCategory]);

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        AN OPEN-SOURCE ENGINEERING KNOWLEDGE UNIVERSE
        <ArrowUpRight size={13} />
      </div>

      <header className="site-header">
        <a href="#" className="brand" aria-label="SystemVerse home">
          <span className="brand-mark">
            <Atom size={22} strokeWidth={1.8} />
          </span>
          <span>SYSTEM<span className="brand-light">VERSE</span></span>
        </a>

        <nav className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#explore" onClick={() => setMobileMenu(false)}>Explore</a>
          <a href="#domains" onClick={() => setMobileMenu(false)}>Knowledge domains</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>About</a>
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
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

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
              <span>H</span><span>D</span><span>N</span><span>AI</span>
            </div>
            <div>
              <strong>Built for curious minds.</strong>
              <span>Open knowledge. No sign-up. No barriers.</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustration of an interconnected software system">
          <div className="visual-topline">
            <span><span className="live-dot" /> SYSTEM MAP / 001</span>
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
            <div key={node.name} className={`system-node ${node.className}`}>
              <span className="node-indicator" />
              <div>
                <strong>{node.name}</strong>
                <small>{node.sub}</small>
              </div>
            </div>
          ))}

          <svg className="connection-lines" viewBox="0 0 600 500" fill="none">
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

      <section className="stats-strip">
        <div><strong>12<span>+</span></strong><span>Knowledge domains</span></div>
        <div><strong>500<span>+</span></strong><span>Learning possibilities</span></div>
        <div><strong>100<span>%</span></strong><span>Open knowledge vision</span></div>
        <div><strong>0</strong><span>Sign-ups required</span></div>
      </section>

      <section className="section domains-section" id="domains">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> MAP YOUR KNOWLEDGE</div>
            <h2>Explore the <span>universe.</span></h2>
            <p>From the smallest instruction to systems serving millions. Find the connections between them all.</p>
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
          {filteredCategories.map((category) => {
            const Icon = category.icon;
            return (
              <a
                href="#explore"
                key={category.name}
                className={`domain-card accent-${category.color}`}
              >
                <div className="domain-card-top">
                  <span className="domain-icon"><Icon size={22} /></span>
                  <span className="domain-number">01</span>
                </div>
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.count} explorations planned</p>
                </div>
                <ArrowUpRight className="domain-arrow" size={18} />
              </a>
            );
          })}
          {filteredCategories.length === 0 && (
            <p className="empty-state">No matching domains. Try another search.</p>
          )}
        </div>
      </section>

      <section className="featured-section" id="explore">
        <div className="section">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> LEARN BY EXPLORING</div>
              <h2>Engineering, <span>unfolded.</span></h2>
              <p>Real-world problems. Visual explanations. Engineering that makes sense.</p>
            </div>
            <span className="section-index">02 — FIELD NOTES</span>
          </div>

          <div className="filter-row">
            {["All", "System Design", "Computer Networks", "Distributed Systems"].map((filter) => (
              <button
                key={filter}
                className={`filter-chip ${activeCategory === filter ? "active" : ""}`}
                onClick={() => setActiveCategory(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="exploration-grid">
            {filteredExplorations.map((item) => (
              <article className={`exploration-card accent-${item.color}`} key={item.number}>
                <div className="exploration-meta">
                  <span>{item.type}</span>
                  <span>/{item.number}</span>
                </div>
                <div className="exploration-art">
                  <div className="art-grid" />
                  <div className="art-orbit art-orbit-a" />
                  <div className="art-orbit art-orbit-b" />
                  <div className="art-center"><Network size={36} /></div>
                  <span className="art-tag">SYSTEM / {item.number}</span>
                </div>
                <div className="exploration-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="tag-row">
                    {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="exploration-footer">
                    <span><BookOpen size={14} /> {item.time} read</span>
                    <span className="coming-soon">COMING SOON</span>
                  </div>
                </div>
              </article>
            ))}
            {filteredExplorations.length === 0 && (
              <p className="empty-state">No explorations match this filter yet.</p>
            )}
          </div>
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-glow" />
        <div className="eyebrow"><span className="eyebrow-line" /> OUR PHILOSOPHY</div>
        <h2>
          Don&apos;t just use
          <br />
          technology.
          <br />
          <span>Understand it.</span>
        </h2>
        <p>
          Behind every tap, every transaction, every stream and every search
          lies an extraordinary world of engineering. Let&apos;s make that world
          understandable to everyone.
        </p>
        <a href="#domains" className="button-primary">
          Enter SystemVerse <ArrowUpRight size={17} />
        </a>
      </section>

      <footer className="site-footer">
        <a href="#" className="brand">
          <span className="brand-mark"><Atom size={20} /></span>
          <span>SYSTEM<span className="brand-light">VERSE</span></span>
        </a>
        <span>THE WORLD BEHIND EVERY CLICK.</span>
        <a href="https://github.com/Drjaickal/systemverse" target="_blank" rel="noreferrer">
          OPEN SOURCE <ArrowUpRight size={13} />
        </a>
        <span>© 2026 SYSTEMVERSE</span>
      </footer>
    </main>
  );
}