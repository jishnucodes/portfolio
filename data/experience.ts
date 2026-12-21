export interface ExperienceItem {
  id: string;
  dates: string;
  role: string;
  company: string;
  location: string;
  bullets: [string, string];
}

export const experience: ExperienceItem[] = [
  {
    id: "exp-1",
    dates: "[2024 — Present]",
    role: "[Senior Full Stack Engineer]",
    company: "[Company One / Studio]",
    location: "[Remote]",
    bullets: [
      "[Led architecture and delivery of core Next.js + PostgreSQL customer platform, cutting P95 response times by N% across key workflows.]",
      "[Established shared TypeScript UI primitives and CI performance budgets adopted across N product squads.]",
    ],
  },
  {
    id: "exp-2",
    dates: "[2022 — 2024]",
    role: "[Full Stack Developer]",
    company: "[Company Two]",
    location: "[City, Country]",
    bullets: [
      "[Built and scaled Node.js APIs and React dashboards serving N+ daily active users with zero-downtime Docker deployments on AWS.]",
      "[Migrated legacy client rendering to server-rendered routes, improving Lighthouse mobile performance from N to 96+.]",
    ],
  },
  {
    id: "exp-3",
    dates: "[2020 — 2022]",
    role: "[Software Engineer]",
    company: "[Company Three]",
    location: "[City, Country]",
    bullets: [
      "[Delivered customer-facing web applications, billing integrations, and automated end-to-end test suites in TypeScript.]",
      "[Partnered directly with design and product leads to standardize accessible form patterns and reduce support tickets by N%.]",
    ],
  },
];
