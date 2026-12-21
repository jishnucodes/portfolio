export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "faq-engagement",
    question: "[What kinds of projects do you typically take on?]",
    answer:
      "[I focus on greenfield web applications, SaaS product builds, full-stack architecture overhauls, and performance-critical frontend systems using Next.js, TypeScript, Node.js, and PostgreSQL.]",
  },
  {
    id: "faq-timeline",
    question: "[How long does a typical product engagement take?]",
    answer:
      "[Focused MVP builds or performance overhauls usually run 4 to 8 weeks. Larger multi-tenant platforms and end-to-end product engagements typically span 8 to 16 weeks with weekly milestone demos.]",
  },
  {
    id: "faq-collaboration",
    question: "[Do you work with existing engineering and design teams?]",
    answer:
      "[Yes. I regularly embed directly inside founder-led startups or product squads—working in your GitHub repository, following your review cadence, and handing over maintainable code and docs.]",
  },
  {
    id: "faq-availability",
    question: "[What is your current availability and pricing structure?]",
    answer:
      "[I take on a limited number of concurrent engagements each quarter on fixed-scope milestones or monthly retainers. Reach out with a short summary of your goals and timeline to check upcoming slots.]",
  },
];
