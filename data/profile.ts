export interface NavLink {
  label: string;
  href: string;
}

export interface IntroPillar {
  index: string;
  title: string;
  description: string;
}

export interface ProfileData {
  name: string;
  brandMark: string;
  yearLabel: string;
  role: string;
  availability: {
    status: string;
    detail: string;
    location: string;
  };
  hero: {
    portraitSrc: string;
    portraitAlt: string;
    headlineLines: [string, string, string];
    intro: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    socialProofText: string;
    socialProofAvatars: { initials: string; label: string }[];
  };
  introPillars: IntroPillar[];
  techStack: string[];
  about: {
    portraitSrc: string;
    portraitAlt: string;
    heading: string;
    paragraphs: string[];
    locationLabel: string;
    availabilityLabel: string;
  };
  contact: {
    heading: string;
    description: string;
    email: string;
    emailLabel: string;
    githubUrl: string;
    linkedinUrl: string;
  };
  footer: {
    copyrightName: string;
    builtWith: string;
  };
  navLinks: NavLink[];
  seo: {
    siteUrl: string;
    title: string;
    description: string;
  };
}

export const profile: ProfileData = {
  name: "Jishnu P",
  brandMark: "Jishnu P",
  yearLabel: "Portfolio / 2026",
  role: "Full Stack Developer",
  availability: {
    status: "Available for new projects",
    detail: "Q1–Q2 2026 · Remote / Hybrid",
    location: "Calicut, Kerala, India · UTC+5:30",
  },
  hero: {
    portraitSrc: "/images/formal-hero.jpg",
    portraitAlt: "Portrait of Jishnu P, full stack developer",
    headlineLines: [
      "Full stack developer",
      "building fast, reliable",
      "web products.",
    ],
    intro:
      "I partner with founders and engineering teams to ship resilient web applications, clean APIs, and interfaces that feel effortless at scale.",
    primaryCta: { label: "View my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
    socialProofText: "Trusted by founders and teams in N countries",
    socialProofAvatars: [
      { initials: "[A]", label: "[Client or teammate A]" },
      { initials: "[B]", label: "[Client or teammate B]" },
      { initials: "[C]", label: "[Client or teammate C]" },
      { initials: "[D]", label: "[Client or teammate D]" },
    ],
  },
  introPillars: [
    {
      index: "01",
      title: "End to end",
      description:
        "[From schema design and API contracts to accessible, responsive UI systems built in one cohesive workflow.]",
    },
    {
      index: "02",
      title: "Built to last",
      description:
        "[Strongly typed TypeScript, pragmatic test coverage, and clear architecture that your team can extend cleanly.]",
    },
    {
      index: "03",
      title: "Fast by default",
      description:
        "[Sub-second page loads, lean client bundles, and careful query optimization baked in from day one.]",
    },
  ],
  techStack: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "AWS",
    "Tailwind CSS",
  ],
  about: {
    portraitSrc: "/images/portrait-casual.jpg",
    portraitAlt: "[Casual portrait of Your Name]",
    heading: "[Engineering clarity from database to browser]",
    paragraphs: [
      "[I am a full stack developer with N+ years of experience designing, building, and scaling production web software for startups and product teams.]",
      "[My focus sits at the intersection of dependable backend engineering and calm, intentional frontend craft—turning complex workflows into fast, legible products.]",
    ],
    locationLabel: "[City, Country]",
    availabilityLabel: "[Available for select projects & advisory]",
  },
  contact: {
    heading: "[Let's build something reliable together]",
    description:
      "[Have a product roadmap, an early prototype, or an existing system that needs speed and structure? Send a note and let's talk.]",
    email: "hello@example.com",
    emailLabel: "[hello@example.com]",
    githubUrl: "https://github.com/your-handle",
    linkedinUrl: "https://linkedin.com/in/your-handle",
  },
  footer: {
    copyrightName: "[Your Name]",
    builtWith: "Designed and built with [your stack]",
  },
  navLinks: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "About", href: "/#about" },
    { label: "FAQ", href: "/#faq" },
  ],
  seo: {
    siteUrl: "https://example.com",
    title: "[Your Name] — Full Stack Developer",
    description:
      "[Full stack developer building fast, reliable web products with Next.js, TypeScript, Node.js, and PostgreSQL.]",
  },
};
