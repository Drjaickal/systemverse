<div align="center">

# SYSTEMVERSE

### The World Behind Every Click.

**An open-source engineering knowledge universe — from the smallest instruction to systems serving millions.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active_Development-brightgreen)]()

[**Explore the Preview**](https://systemverse-git-feat-homepage-v1-dr-jaickals-projects.vercel.app/) ·
[**GitHub Repository**](https://github.com/Drjaickal/systemverse) ·
[**Connect on LinkedIn**](https://www.linkedin.com/in/avijit-acharya-532a76209/)

</div>

---

## 🌌 What is SystemVerse?

Technology is everywhere. But the systems behind it often feel like a black box.

**SystemVerse is an open-source, visual-first engineering knowledge platform built to make those systems understandable.** It connects concepts across computer science, operating systems, networking, databases, backend engineering, system design, cloud, DevOps, cybersecurity, AI/ML, and hardware architecture.

Instead of treating engineering as a collection of disconnected definitions, SystemVerse aims to explain **how the pieces work together** — with structured lessons, real-world scenarios, technical diagrams, and interactive simulations.

> You don't just learn what a technology is. You follow what happens behind the scenes.

## ✨ Why SystemVerse?

- **Understand the internals:** Explore what happens behind everyday actions such as opening a URL, executing a query, or running a program.
- **Learn through visuals:** Interactive, step-based simulations make complex flows easier to follow.
- **Connect the dots:** Discover how networking, operating systems, databases, backend services, and infrastructure depend on one another.
- **Learn at your own pace:** Lessons are organized by engineering domain, difficulty, and estimated reading time.
- **Explore without an account:** The platform is designed around public learning content, without making sign-in a prerequisite.
- **Open-source by design:** The project is built with widely used web technologies and aims to remain approachable for contributors.

## 🧭 Engineering domains

SystemVerse organizes knowledge into connected domains:

| Domain | What you'll explore |
|---|---|
| Computer Science | Core concepts, algorithms, and the foundations of computing |
| Operating Systems | Processes, threads, scheduling, memory, and execution |
| Networking | DNS, TCP, TLS, HTTP, routing, and browser requests |
| Databases | SQL, query execution, indexing, and data management |
| Backend Engineering | APIs, authentication, services, and server-side systems |
| Frontend Engineering | Browser-side applications and user interfaces |
| System Design | Scalability, concurrency, reliability, and architecture |
| Cloud Computing | Cloud concepts and distributed infrastructure |
| DevOps & Infrastructure | Deployment, automation, and operational systems |
| Cybersecurity | Security concepts and defensive engineering |
| AI & Machine Learning | Models, learning systems, and AI foundations |
| Hardware Architecture | CPUs, registers, ALUs, and instruction execution |

## 🎬 Learn by seeing how systems work

SystemVerse includes a reusable 2D simulation foundation. The goal is to make engineering processes visible and explorable rather than relying only on long blocks of text.

The current simulation experience includes:

- Guided, step-based playback
- Play, pause, replay, and timeline progress
- Adjustable playback speed
- Previous/next step navigation
- A shared simulation engine and typed scene definitions
- A browser-request example that demonstrates the journey from entering a URL to receiving and rendering a response

The simulation system is designed to grow through reusable visual primitives and scene definitions, so new topics can share a consistent learning experience.

## 🏗️ Architecture

SystemVerse follows a **static-first, content-driven architecture**. Lesson and domain data live in the repository, are validated with schemas, and are rendered through reusable pages and components.

```text
systemverse/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
├── src/
│   ├── app/
│   │   ├── domains/
│   │   │   └── [slug]/
│   │   ├── lessons/
│   │   │   └── [slug]/
│   │   ├── simulation-preview/
│   │   ├── globals.css
│   │   ├── home-client.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── lessons/
│   │   │   ├── LessonContentRenderer.tsx
│   │   │   └── LessonNavigation.tsx
│   │   ├── search/
│   │   │   └── GlobalSearch.tsx
│   │   └── simulations/
│   │       ├── SimulationPlayer.tsx
│   │       └── simulation-player.css
│   ├── content/
│   │   ├── domains/
│   │   ├── lessons/
│   │   └── lesson-documents/
│   ├── lib/
│   │   ├── content/
│   │   ├── search/
│   │   └── simulation/
│   └── simulations/
│       └── networking/
│           └── browser-request/
│               ├── BrowserRequestScene.tsx
│               └── scene.ts
├── package.json
└── README.md
```

### How the pieces fit together

```mermaid
flowchart TD
    A[Content source in repository] --> B[Zod content schemas]
    B --> C[Domain and lesson registries]
    C --> D[Next.js routes]
    D --> E[Lesson content renderer]
    D --> F[Domain and lesson navigation]
    C --> G[MiniSearch index]
    G --> H[Global search UI]
    I[Typed simulation scene] --> J[Simulation engine]
    J --> K[Reusable simulation player]
    K --> E
    L[GitHub repository] --> M[GitHub Actions CI]
    M --> N[Lint, TypeScript, production build]
    N --> O[Vercel deployment]
```

### Architecture principles

| Principle | How SystemVerse applies it |
|---|---|
| Content-driven | Lessons and domains are defined as structured repository content |
| Schema-validated | Zod validates domain, lesson, and lesson-document structures |
| Reusable UI | Shared renderers, navigation, search, and simulation player |
| Static-first | Public learning pages are pre-rendered wherever possible |
| Searchable | MiniSearch indexes lesson and domain metadata |
| Deterministic simulations | Scene state is reconstructed from initial state and ordered events |
| Quality gates | CI runs linting, TypeScript checks, and a production build |

## 🧰 Technology stack

| Layer | Technology | Purpose |
|---|---|---|
| Framework | [Next.js 16](https://nextjs.org/) | App Router, routing, rendering, and static generation |
| UI | [React 19](https://react.dev/) | Component-based interface |
| Language | [TypeScript](https://www.typescriptlang.org/) | Typed application and simulation contracts |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) + CSS | Responsive interface and simulation styling |
| Icons | [Lucide React](https://lucide.dev/) | Consistent interface icons |
| Content validation | [Zod](https://zod.dev/) | Runtime validation of structured content |
| Search | [MiniSearch](https://github.com/lucaong/minisearch) | Lightweight client-side/full-text search index |
| CI | [GitHub Actions](https://github.com/features/actions) | Automated quality checks |
| Hosting | [Vercel](https://vercel.com/) | Preview and production deployment |

## 🔍 Search experience

The global search is powered by MiniSearch and indexes the available lesson and domain metadata. Visitors can search for a concept and navigate directly to a matching lesson or domain.

The search experience is intentionally lightweight: it works against the content shipped with the application rather than requiring a separate search server.

## 📚 Current learning content

The repository currently includes structured lesson entries and a detailed lesson document for:

- **What Happens When You Type a URL?** — follows a browser request through DNS, TCP, TLS, HTTP, servers, and rendering.

Other lesson entries are present in the content catalogue; their detailed lesson material is being developed incrementally. The project is actively evolving, so the catalogue and capabilities will expand over time.

## 🚀 Run SystemVerse locally

### Prerequisites

- Node.js 24 or a compatible newer LTS release
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Drjaickal/systemverse.git
cd systemverse
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Run quality checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 🧪 Continuous integration

GitHub Actions runs the project's quality checks for pushes to `main` and feature branches, as well as pull requests targeting `main`.

The workflow checks:

1. Dependency installation using `npm ci`
2. ESLint
3. TypeScript compilation
4. Next.js production build

This helps catch issues before changes are integrated into the main branch.

## 🗺️ Project direction

SystemVerse is being developed in stages. The broader direction includes:

- More deeply researched lessons across all engineering domains
- More reusable 2D simulations and technical visual explainers
- HLD and LLD architecture walkthroughs
- Distributed systems, reliability, failure, and recovery case studies
- Cloud, DevOps, networking, security, AI/ML, and hardware learning paths
- Improved search and content discovery
- A carefully moderated way for the community to suggest missing topics

These are project directions, not claims that every item is already implemented.

## 🤝 Contributing

Contributions, corrections, and thoughtful suggestions are welcome.

A useful contribution can be:

- Improving the accuracy or clarity of a lesson
- Adding a new engineering topic
- Creating a reusable diagram or simulation
- Fixing an accessibility or responsive-design issue
- Improving documentation, tests, or developer experience

### Suggested contribution workflow

1. Fork the repository.
2. Create a feature branch.
3. Make a focused change.
4. Run lint, TypeScript, and build checks.
5. Open a pull request with a clear explanation and screenshots where useful.

Please distinguish verified technical facts from simplified educational models, and include trustworthy references when adding technical content.

## 🔐 Project philosophy

- Free and open-source-first
- No mandatory account for reading public lessons
- No paid AI API required for the current learning experience
- Prefer static content and lightweight client-side functionality
- Explain trade-offs and limitations rather than presenting one design as universally correct
- Keep generated or unreviewed material clearly distinguished from curated learning content

## 👨‍💻 Creator

<div align="center">

### Avijit Acharya

**Computer Science & Engineering Student · Developer · Open-source Builder**

[![GitHub](https://img.shields.io/badge/GitHub-Drjaickal-181717?logo=github)](https://github.com/Drjaickal)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?logo=linkedin)](https://www.linkedin.com/in/avijit-acharya-532a76209/)

📧 **Email:** `drjaickal12@gmail.com`

</div>

---

<div align="center">

**Built to make the invisible parts of technology visible.**

If SystemVerse helps you understand something new, consider giving the repository a ⭐.

[Back to top](#systemverse)

</div>
