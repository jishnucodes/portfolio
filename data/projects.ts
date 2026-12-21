export interface ProjectGalleryItem {
  id: string;
  label: string;
  caption: string;
  aspect: "16/10" | "16/9";
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  counter: string;
  title: string;
  tagline: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshotLabel: string;
  role: string;
  timeline: string;
  client: string;
  overview: string;
  challenge: string;
  solution: string;
  outcomes: ProjectMetric[];
  stack: {
    category: string;
    items: string[];
  }[];
  gallery: ProjectGalleryItem[];
}

export const projects: Project[] = [
  {
    slug: "project-one-platform",
    counter: "01 / 04",
    title: "[Project One — Multi-Tenant SaaS Platform]",
    tagline:
      "[Real-time workspace and billing engine built for distributed B2B operations teams.]",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
    githubUrl: "https://github.com/your-handle/project-one",
    liveUrl: "https://example.com/project-one",
    screenshotLabel: "[01 / Product dashboard & workspace overview placeholder]",
    role: "[Lead Full Stack Developer]",
    timeline: "[14 weeks · 2026]",
    client: "[Series A SaaS Company]",
    overview:
      "[Architected and shipped the core web application, tenant isolation layer, and automated usage metering pipeline from initial schema to production launch.]",
    challenge:
      "[The previous prototype suffered from slow cold queries, inconsistent permissions across workspaces, and manual onboarding steps that delayed enterprise trials.]",
    solution:
      "[Redesigned the relational model with row-level tenant scoping, introduced optimistic UI updates backed by typed server actions, and moved heavy aggregations to indexed materialized views.]",
    outcomes: [
      { label: "[P95 Page Load]", value: "[380ms]" },
      { label: "[Query Reduction]", value: "[-64%]" },
      { label: "[Onboarding Time]", value: "[< 3 min]" },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "PostgreSQL", "REST / Webhooks"] },
      { category: "Infrastructure", items: ["Docker", "AWS ECS", "CloudFront"] },
    ],
    gallery: [
      {
        id: "one-overview",
        label: "[Screen 01 — Workspace Control Center]",
        caption:
          "[Primary command view consolidating tenant health, active seats, and billing telemetry.]",
        aspect: "16/10",
      },
      {
        id: "one-workflow",
        label: "[Screen 02 — Role & Permission Matrix]",
        caption:
          "[Granular RBAC editor with instant preview of policy inheritance across teams.]",
        aspect: "16/10",
      },
    ],
  },
  {
    slug: "project-two-analytics",
    counter: "02 / 04",
    title: "[Project Two — Telemetry & Analytics Console]",
    tagline:
      "[High-throughput event ingestion and sub-second filtering interface for developer teams.]",
    tags: ["React", "Node.js", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/your-handle/project-two",
    screenshotLabel: "[02 / Live query builder & metrics stream placeholder]",
    role: "[Full Stack Engineer]",
    timeline: "[10 weeks · 2025]",
    client: "[Developer Infrastructure Startup]",
    overview:
      "[Built an interactive observability console capable of slicing millions of structured events without blocking the main browser thread.]",
    challenge:
      "[Analysts needed responsive multi-facet filtering and shareable query URLs while ingest pipelines handled bursty production traffic.]",
    solution:
      "[Implemented a URL-synchronized query state machine, virtualized high-density tables, and partitioned PostgreSQL time-series tables behind a pooled Node.js API.]",
    outcomes: [
      { label: "[Filter Response]", value: "[< 120ms]" },
      { label: "[Daily Events]", value: "[25M+]" },
      { label: "[Lighthouse Perf]", value: "[99 / 100]" },
    ],
    stack: [
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "PostgreSQL", "Worker Queues"] },
      { category: "Infrastructure", items: ["Docker", "AWS RDS", "S3"] },
    ],
    gallery: [
      {
        id: "two-console",
        label: "[Screen 01 — Event Stream Explorer]",
        caption:
          "[Keyboard-first trace explorer with synchronized timeline scrubbing and filter chips.]",
        aspect: "16/10",
      },
      {
        id: "two-alerts",
        label: "[Screen 02 — Threshold & Alert Rules]",
        caption:
          "[Rule builder with dry-run validation against historical event windows.]",
        aspect: "16/10",
      },
    ],
  },
  {
    slug: "project-three-commerce",
    counter: "03 / 04",
    title: "[Project Three — Headless Commerce Engine]",
    tagline:
      "[Edge-cached storefront and custom inventory API tailored for global multi-currency drops.]",
    tags: ["Next.js", "TypeScript", "AWS", "Tailwind CSS"],
    githubUrl: "https://github.com/your-handle/project-three",
    liveUrl: "https://example.com/project-three",
    screenshotLabel: "[03 / Storefront checkout & catalog architecture placeholder]",
    role: "[Principal Frontend & API Engineer]",
    timeline: "[12 weeks · 2025]",
    client: "[Direct-to-Consumer Brand]",
    overview:
      "[Replaced a sluggish monolithic storefront with an edge-rendered Next.js frontend and idempotent checkout orchestration.]",
    challenge:
      "[Flash traffic spikes during product releases routinely caused cart timeouts, stale inventory counts, and double-charge edge cases.]",
    solution:
      "[Combined incremental static catalog rendering with atomic stock reservation locks, idempotency keys, and zero-CLS product media galleries.]",
    outcomes: [
      { label: "[Checkout Speed]", value: "[2.1x faster]" },
      { label: "[Peak Uptime]", value: "[99.99%]" },
      { label: "[Mobile Conversion]", value: "[+28%]" },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "PostgreSQL", "Stripe Webhooks"] },
      { category: "Infrastructure", items: ["AWS", "Docker", "Edge Caching"] },
    ],
    gallery: [
      {
        id: "three-pdp",
        label: "[Screen 01 — Product Detail & Variant Selector]",
        caption:
          "[Instant variant switching with pre-reserved stock indicators and keyboard navigation.]",
        aspect: "16/10",
      },
      {
        id: "three-checkout",
        label: "[Screen 02 — Single-Page Checkout Flow]",
        caption:
          "[Validated address, shipping tier, and payment steps with optimistic error recovery.]",
        aspect: "16/10",
      },
    ],
  },
  {
    slug: "project-four-collab",
    counter: "04 / 04",
    title: "[Project Four — Collaborative Review Portal]",
    tagline:
      "[Structured client approval workflow with versioned deliverables and audit trails.]",
    tags: ["React", "Next.js", "PostgreSQL", "TypeScript"],
    githubUrl: "https://github.com/your-handle/project-four",
    screenshotLabel: "[04 / Client review thread & version diff placeholder]",
    role: "[Full Stack Developer]",
    timeline: "[8 weeks · 2025]",
    client: "[Product & Design Studio]",
    overview:
      "[Designed and delivered a focused client portal replacing scattered email threads with versioned milestones, inline sign-offs, and automated release digests.]",
    challenge:
      "[Stakeholders lost track of feedback across documents, delaying sprint sign-offs and creating ambiguity around final scope.]",
    solution:
      "[Built an immutable milestone ledger with magic-link authentication, keyboard-accessible review threads, and automated PDF/audit exports.]",
    outcomes: [
      { label: "[Approval Cycle]", value: "[-45% time]" },
      { label: "[Client Adoption]", value: "[96%]" },
      { label: "[Accessibility]", value: "[WCAG AA]" },
    ],
    stack: [
      { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "PostgreSQL", "Signed URLs"] },
      { category: "Infrastructure", items: ["Docker", "AWS S3"] },
    ],
    gallery: [
      {
        id: "four-portal",
        label: "[Screen 01 — Milestone Timeline & Sign-off]",
        caption:
          "[Clear status gates with timestamped stakeholder approvals and diff notes.]",
        aspect: "16/10",
      },
      {
        id: "four-threads",
        label: "[Screen 02 — Contextual Feedback Drawer]",
        caption:
          "[Resolved/open comment filtering with instant permalink sharing.]",
        aspect: "16/10",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
