export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
}

export const services: ServiceItem[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend development",
    description:
      "[Accessible, responsive React and Next.js interfaces engineered for clarity, crisp typography, and smooth 60fps interactions.]",
    capabilities: [
      "[Design systems & component libraries]",
      "[App Router SSR, streaming & state]",
      "[Motion & WCAG AA accessibility]",
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend and APIs",
    description:
      "[Reliable Node.js and TypeScript services with clean domain boundaries, strict validation, and predictable error handling.]",
    capabilities: [
      "[REST, webhooks & typed RPC contracts]",
      "[Auth, RBAC & multi-tenant security]",
      "[Background jobs & idempotent queues]",
    ],
  },
  {
    id: "data-cloud",
    index: "03",
    title: "Data and cloud",
    description:
      "[Pragmatic PostgreSQL schema design, containerized deployments, and observable AWS infrastructure built to scale calmly.]",
    capabilities: [
      "[PostgreSQL modeling & query tuning]",
      "[Docker & CI/CD release pipelines]",
      "[AWS compute, storage & monitoring]",
    ],
  },
  {
    id: "performance",
    index: "04",
    title: "Performance and polish",
    description:
      "[Targeted audits and refactoring to eliminate layout shift, trim bundle weight, and elevate Core Web Vitals above 95.]",
    capabilities: [
      "[Bundle & rendering waterfall audits]",
      "[Zero-CLS asset & font optimization]",
      "[Interaction latency & micro-polish]",
    ],
  },
];
