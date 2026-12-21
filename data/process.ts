export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const processSteps: ProcessStep[] = [
  {
    id: "discover",
    step: "01",
    title: "Discover",
    description:
      "[Align on product goals, technical constraints, existing bottlenecks, and success metrics before writing a line of code.]",
    deliverable: "[Scope brief & architecture notes]",
  },
  {
    id: "design",
    step: "02",
    title: "Design",
    description:
      "[Define data models, API contracts, component hierarchy, and interaction states so engineering moves without guesswork.]",
    deliverable: "[System spec & UI prototype]",
  },
  {
    id: "build",
    step: "03",
    title: "Build",
    description:
      "[Ship vertical slices in weekly increments with strict TypeScript, automated checks, and staging previews for fast feedback.]",
    deliverable: "[Tested PRs & preview builds]",
  },
  {
    id: "launch",
    step: "04",
    title: "Launch",
    description:
      "[Harden performance, verify accessibility and telemetry, deploy cleanly to production, and hand over clear documentation.]",
    deliverable: "[Production release & runbook]",
  },
];
