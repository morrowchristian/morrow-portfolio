// src/data/projects.ts — CORRECTED 2026-11-13, updated 2026-11-14
// 2026-11-14 fixes: "Live Demo" buttons linked to GitHub repos, not live sites —
// the detail panel renders demoLink as "Live Demo", so demoLink is now kept ONLY where
// a live site was verified. Five projects have verified live demos — Business Website
// Template (Vercel), RealSync CRM (self-hosted), personal-tracker (Vercel), Hiawatha Brown
// 2026 (hiawatha2026.com), and Baseline (Vercel); the other three (MyNotes, Event
// Dashboard, Timespan Calculator) keep repoLink only; no live demo is claimed for them.
// Hiawatha tags now include Next.js + Tailwind CSS (its repo README: Next.js 16,
// React 19, TypeScript, Tailwind v4). Timespan Calculator is a Chrome extension,
// not a generic web utility — description/tags corrected to say so.
// 2026-11-17: thumbnails now live in public/ — the image paths are
// public-folder URLs Vite serves as-is (e.g. "/project2.jpg").
// The old "src/assets/projects/..." strings 404'd because
// Vite does not bundle images referenced as bare strings.
// 2026-11-22: North Georgia Awning removed from the portfolio; Business Website
// Template added in its place (first, featured) with its verified Vercel demo.
// Thumbnail is a real screenshot of the live template's Component Explorer
// (public/business-website-template.png, 1280x853), captured 2026-11-22.
// 2026-11-23: RealSync CRM added second (featured) with its verified Vercel demo
// and a real screenshot of the live dashboard as its thumbnail
// (public/realsync-dashboard.png).
// 2026-12-20: modal.decisions added per project (judgment receipts draft,
// Christian-approved wording) and rendered on each project card.
// 2026-12-13: RealSync demo link moved to the self-hosted Docker deployment
// (realsync.tailaef3ad.ts.net, Tailscale Funnel); Vercel/Render remains a backup.
export const projects = [
  {
    title: "Business Website Template",
    description:
      "A reusable, component-driven website template for small business sites — 15 components with a live explorer, guides, and a complete example site.",
    image: "/business-website-template.png",
    tags: ["Astro", "Tailwind CSS", "TypeScript"],
    featured: true,
    demoLink: "https://business-website-template-three.vercel.app",
    repoLink: "https://github.com/morrowchristian/business-website-template",
    modal: {
      longDescription:
        "A reusable Astro + Tailwind CSS starter for building small business websites. Fifteen components with a live explorer (preview, variants, API docs, code examples), three guides (Page Catalog, Technical Checklist, Design Tokens), and a complete fictional example site — Cedar Creek Plumbing — built from the components. Dark mode ships as a component, and the template includes a sitemap and SEO meta tags.",
      images: ["/business-website-template.png"],
      highlights: [
        "15 reusable components with a live explorer",
        "Complete example site built from the components",
        "Guides: Page Catalog, Technical Checklist, Design Tokens",
      ],
      decisions: [
        "Preview-first component explorer, so a business owner can compare styles without reading code.",
        "North Georgia Awning is example content in the showcase; the live client site stays untouched.",
        "Each component carries multiple style options instead of one fixed look.",
      ],
    },
  },
  {
    title: "RealSync CRM",
    description:
      "A full-stack CRM for home service businesses — Django REST API with JWT authentication, React frontend, PostgreSQL. Containerized with Docker Compose and self-hosted behind a Tailscale Funnel HTTPS tunnel; guest demo, no account needed.",
    image: "/realsync-dashboard.png",
    tags: ["Django", "React", "TypeScript", "PostgreSQL", "Docker"],
    featured: true,
    demoLink: "https://realsync.tailaef3ad.ts.net",
    repoLink: "https://github.com/morrowchristian/RealSync",
    modal: {
      longDescription:
        "A full-stack CRM for lead and contract management. JWT authentication with token refresh, lead and contract management with archive and restore, and a real dashboard with lead counts by status, contracts, pending signatures, and recent leads. The lead form is wide and professional — grouped Contact, Details, and Lead Info sections with company, lead source, notes, and preferred contact method, real labels, and frontend plus backend validation — and an admin can add custom fields and set field preferences in Settings, saved per user in the backend. Lead cards are clickable with a Cards/Sheet table toggle, archive and delete use in-app confirmations, and the sidebar has an active-page highlight. The full stack runs in Docker Compose (Postgres, Django/Gunicorn, nginx reverse proxy) self-hosted on a home server and exposed over HTTPS via Tailscale Funnel — no cold starts, and the guest demo at /demo needs no account.",
      images: ["/realsync-dashboard.png"],
      highlights: [
        "Lead & contract management with archive and restore",
        "Sophisticated lead form with validation and admin-configurable custom fields",
        "Dashboard, clickable cards, and Cards/Sheet views",
        "Self-hosted Docker deployment with guest demo — no account needed",
      ],
      decisions: [
        "Self-hosted on a spare Mac via Docker + Tailscale Funnel after Oracle's free tier had no capacity — $0/mo, public guest demo, admin stays local-only.",
        "Scoped to home services: no estimate or lead goes cold.",
        "Read-only guest demo instead of open trial data, so visitors see real screens without polluting an account.",
      ],
    },
  },
  {
    title: "personal-tracker",
    description:
      "Full-stack task tracker with a React frontend and Django REST API, GitHub sign-in, JWT authentication, and protected routes.",
    image: "/personal-tracker-dashboard.jpg",
    tags: ["React", "Django", "Python", "JavaScript"],
    featured: true,
    repoLink: "https://github.com/morrowchristian/personal-tracker",
    demoLink: "https://personal-tracker-indol.vercel.app",
    modal: {
      longDescription:
        "A full-stack React + Django REST API task tracker with GitHub sign-in, JWT authentication, and protected routes. Create, edit, complete, and delete tasks with due dates and priorities — each user only sees their own tasks.",
      images: ["/personal-tracker-dashboard.jpg"],
      highlights: [
        "Task CRUD with due dates and priorities",
        "GitHub OAuth sign-in",
        "JWT authentication and protected routes",
        "Per-user task isolation",
      ],
      decisions: [
        "Kept GitHub OAuth instead of removing auth; added one-click demo login so visitors see it working without an account.",
        "Moved the database to Neon before Render's free tier expired — config change, not a rewrite.",
        "Demo creates a fresh seeded user per click, so visitors never see each other's tasks.",
      ],
    },
  },
  {
    title: "Hiawatha Brown 2026 — City Council Campaign",
    description:
      "The campaign website for Hiawatha Brown for Cleveland, TN City Council 2026 — built as Campaign Manager & Digital Strategist. The campaign defeated the incumbent.",
    image: "/hiawatha-banner.jpg",
    tags: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    featured: false,
    demoLink: "https://www.hiawatha2026.com",
    repoLink: "https://github.com/morrowchristian/hiawatha-brown-2026",
    modal: {
      longDescription:
        "The campaign website for Hiawatha Brown for City Council, 2026, built as Campaign Manager & Digital Strategist. A single-page site with the candidate's bio, platform, district map, and contact — and the campaign won, defeating the incumbent.",
      images: ["/hiawatha-banner.jpg"],
      highlights: [
        "Campaign website — bio, platform, district map",
        "Campaign defeated the incumbent",
        "Built with Next.js, React & TypeScript",
      ],
      decisions: [
        "Built for a real City Council campaign Christian also managed — site and strategy were the same job.",
        "Live at hiawatha2026.com; the campaign defeated the incumbent.",
      ],
    },
  },
  {
    title: "MyNotes",
    description:
      "A SwiftUI note-taking app with block-based pages, folders, tags, custom themes, iCloud sync, global search, export, widgets, voice notes, and handwriting.",
    image: "/project2.jpg",
    tags: ["SwiftUI", "Swift"],
    featured: false,
    repoLink: "https://github.com/morrowchristian/MyNotes",
    modal: {
      longDescription:
        "A SwiftUI note-taking app built around blocks — text, to-dos, calendar, quotes, code, images, toggles, links, voice notes, and drawings — with templates for common page types. Pages organize into folders, filter by tags, and restyle with custom themes, with a polished dark mode. iCloud sync keeps notes across devices, global search finds any page or block, and pages export as Markdown, PDF, or print. Home screen widgets show recent pages, and voice notes and Apple Pencil drawing work as blocks.",
      images: ["/project2.jpg"],
      highlights: [
        "Block-based notes with folders, tags & templates",
        "iCloud sync, global search & export (Markdown/PDF/print)",
        "Voice notes, handwriting & home screen widgets",
      ],
      decisions: [
        "SwiftUI, no external dependencies; block-based pages (text, to-do, calendar, code, drawing, voice).",
        "Honest status: still being verified in Xcode — iCloud/CloudKit and widget setup happen on Christian's Mac.",
      ],
    },
  },
  {
    title: "Event Dashboard",
    description:
      "A dashboard interface for managing events and tasks with a clean, data-driven layout.",
    image: "/eventflow-dashboard.png",
    tags: ["JavaScript", "HTML", "CSS", "Playwright"],
    featured: true,
    repoLink: "https://github.com/morrowchristian/event-dashboard",
    modal: {
      longDescription:
        "A dashboard application designed to manage event data with clarity and efficiency. Includes tables, filters, and responsive layouts. Playwright tests exist; the repo README says they need updating, so no coverage percentage is claimed.",
      images: ["/eventflow-dashboard.png"],
      highlights: [
        "Dashboard UI with clean data layout",
        "Event and task management",
        "Responsive and modular components",
      ],
      decisions: [
        "Featured for the dashboard UI work; repo-only for now, no live demo claimed.",
        "Known cleanup queued: hardcoded placeholder user in the header/team grid.",
      ],
    },
  },
  {
    title: "Timespan Calculator",
    description:
      "A Chrome extension for calculating time differences and adding minutes to times, with smart time parsing and a clean UI.",
    image: "/timespan-card.png",
    tags: ["JavaScript", "HTML", "CSS", "Chrome Extension"],
    featured: false,
    repoLink: "https://github.com/morrowchristian/timespan-calculator",
    modal: {
      longDescription:
        "A Chrome extension that calculates minutes between two times and adds minutes to a start time, with smart parsing of formats like 9a, 930a, and 9:30 AM. Built with vanilla JavaScript and the Chrome Extension API.",
      images: ["/timespan-card.png"],
      highlights: [
        "Smart time parsing",
        "Add-minutes calculation",
        "Clean and simple UI",
      ],
      decisions: [
        "Small utility, shipped v1.1.0: calculate time spans with a clear, single-purpose UI.",
        "Kept deliberately narrow — one job, done cleanly.",
      ],
    },
  },
  {
    title: "Baseline",
    description:
      "Construction job costing & crew scheduling — a single-page dashboard with roles and auth, budget tracking, and a crew schedule. Next.js, Prisma, Postgres.",
    image: "/baseline-dashboard.png",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Auth.js", "TypeScript"],
    featured: true,
    demoLink: "https://baseline-omega-ochre.vercel.app",
    repoLink: "https://github.com/morrowchristian/baseline",
    modal: {
      longDescription:
        "A construction job costing and crew scheduling app. The journal is the dashboard: tabbed Jobs, Costs, Time Logs, Crew, Schedule, and Users views on a single page, with KPI cards, an over-budget alert banner, a budget-by-job donut, and a jobs-at-a-glance table. Auth.js sign-in with four roles (Owner, Project Manager, Crew Member, Viewer) scoping what each user can see, and a seeded demo dataset (5 jobs, 6 crew, $299,500 budget). Deployed on Vercel with a Neon Postgres database.",
      images: ["/baseline-dashboard.png"],
      highlights: [
        "Single-page journal dashboard with KPI cards and budget donut",
        "Role-based access: Owner, Project Manager, Crew Member, Viewer",
        "Job costing vs budget with over-budget alerts",
      ],
      decisions: [
        "Scoped to construction job costing + crew scheduling only, so it doesn't overlap RealSync.",
        "Roles (Owner / Project Manager / Crew Member / Viewer) gate money visibility — Crew sees schedule, not costs.",
        "One-click demo signs visitors in as a shared demo Owner; shared seed data is a known trade-off.",
      ],
    },
  },
];
