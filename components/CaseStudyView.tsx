"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { HERO_EASE } from "@/lib/motion";
import { useReducedMotionPref } from "@/lib/hooks";
import { Magnetic, RevealSection, SlideInLabel } from "@/components/MotionPrimitives";

interface CaseStudyViewProps {
  project: Project;
  previousProject: Project;
  nextProject: Project;
}

export function CaseStudyView({
  project,
  previousProject,
  nextProject,
}: CaseStudyViewProps) {
  const reduced = useReducedMotionPref();

  return (
    <article className="pb-24">
      {/* Case Study Hero */}
      <section
        aria-labelledby="case-study-title"
        className="border-b border-border-subtle pt-12 pb-16 md:pt-20 md:pb-24"
      >
        <div className="site-container">
          <Link
            href="/#work"
            className="theme-transition inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-border bg-surface px-4 font-mono text-xs font-medium text-text-muted transition-colors hover:border-border-strong hover:text-text"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back to selected work</span>
          </Link>

          <div className="mt-10 max-w-4xl">
            <p className="font-mono text-xs font-medium tracking-wider text-accent-ink">
              {project.counter}
            </p>
            <h1
              id="case-study-title"
              className="mt-4 text-[36px] leading-[1.1] font-bold tracking-[-0.035em] text-text md:text-[56px]"
            >
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-[1.6] text-text-muted md:text-[19px]">
              {project.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-accent px-5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <span>View source on GitHub</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              </Magnetic>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-transition inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-border bg-surface px-5 text-sm font-medium text-text transition-colors hover:border-border-strong"
                >
                  <span>Live preview</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Shared-image transition frame */}
          <motion.div
            layoutId={reduced ? undefined : `project-frame-${project.slug}`}
            transition={{ duration: reduced ? 0.15 : 0.65, ease: HERO_EASE }}
            className="mt-12 aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-border bg-image-placeholder"
          >
            <div className="flex h-full w-full flex-col justify-between p-6 md:p-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                </div>
                <span className="font-mono text-xs text-text-muted">
                  16 : 10 · Hero Preview
                </span>
              </div>

              <div className="my-auto grid grid-cols-12 gap-4 opacity-65">
                <div className="col-span-8 h-28 rounded-[14px] border border-border bg-surface/55 md:h-44" />
                <div className="col-span-4 h-28 rounded-[14px] border border-border bg-surface/40 md:h-44" />
                <div className="col-span-12 h-14 rounded-[12px] border border-border-subtle bg-bg/45 md:h-20" />
              </div>

              <p className="font-mono text-xs text-text-muted md:text-sm">
                {project.screenshotLabel}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Role, Client, Timeline & Outcomes */}
      <section
        aria-label="Project metadata and outcomes"
        className="border-b border-border-subtle bg-bg-raised/40 py-14 md:py-16"
      >
        <div className="site-container">
          <RevealSection>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-text-muted uppercase">
                  Role
                </p>
                <p className="mt-2 text-base font-medium text-text">
                  {project.role}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-widest text-text-muted uppercase">
                  Client
                </p>
                <p className="mt-2 text-base font-medium text-text">
                  {project.client}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-widest text-text-muted uppercase">
                  Timeline
                </p>
                <p className="mt-2 font-mono text-sm text-text">
                  {project.timeline}
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-border-subtle pt-10 sm:grid-cols-3">
              {project.outcomes.map((outcome) => (
                <div
                  key={outcome.label}
                  className="theme-transition rounded-[20px] border border-border bg-surface p-6"
                >
                  <p className="font-mono text-2xl font-bold text-accent-ink md:text-3xl">
                    {outcome.value}
                  </p>
                  <p className="mt-2 font-mono text-xs text-text-muted">
                    {outcome.label}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Overview, Challenge, Solution */}
      <section
        aria-labelledby="overview-heading"
        className="border-b border-border-subtle py-16 md:py-24"
      >
        <div className="site-container">
          <RevealSection>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SlideInLabel>
                  <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
                    Overview
                  </p>
                </SlideInLabel>
                <h2
                  id="overview-heading"
                  className="mt-3 text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-text md:text-[36px]"
                >
                  [Context &amp; execution]
                </h2>
              </div>

              <div className="flex flex-col gap-8 lg:col-span-8">
                <div>
                  <h3 className="font-mono text-xs tracking-wider text-text-muted uppercase">
                    Summary
                  </h3>
                  <p className="mt-3 text-base leading-[1.6] text-text md:text-[18px]">
                    {project.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="theme-transition rounded-[20px] border border-border bg-surface p-6">
                    <h3 className="font-mono text-xs tracking-wider text-accent-ink uppercase">
                      Challenge
                    </h3>
                    <p className="mt-3 text-base leading-[1.6] text-text-muted">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="theme-transition rounded-[20px] border border-border bg-surface p-6">
                    <h3 className="font-mono text-xs tracking-wider text-accent-ink uppercase">
                      Solution
                    </h3>
                    <p className="mt-3 text-base leading-[1.6] text-text-muted">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Stack */}
      <section
        aria-labelledby="stack-heading"
        className="border-b border-border-subtle bg-bg-raised/40 py-16 md:py-24"
      >
        <div className="site-container">
          <RevealSection>
            <SlideInLabel>
              <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
                Stack
              </p>
            </SlideInLabel>
            <h2
              id="stack-heading"
              className="mt-3 text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-text md:text-[36px]"
            >
              [Architecture &amp; tooling]
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {project.stack.map((group) => (
                <div
                  key={group.category}
                  className="theme-transition rounded-[20px] border border-border bg-surface p-6"
                >
                  <h3 className="font-mono text-xs font-medium tracking-wider text-accent-ink uppercase">
                    {group.category}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border-subtle bg-bg-raised px-3.5 py-1 font-mono text-xs text-text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gallery-heading" className="py-16 md:py-24">
        <div className="site-container">
          <RevealSection>
            <SlideInLabel>
              <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
                Gallery
              </p>
            </SlideInLabel>
            <h2
              id="gallery-heading"
              className="mt-3 text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-text md:text-[36px]"
            >
              [Product screens &amp; flows]
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-8">
              {project.gallery.map((item) => (
                <figure
                  key={item.id}
                  className="theme-transition rounded-[22px] border border-border bg-surface p-5 md:p-7"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-border bg-image-placeholder">
                    <div className="flex h-full w-full flex-col justify-between p-5 md:p-8">
                      <span className="font-mono text-xs text-text-muted">
                        {item.aspect}
                      </span>
                      <div className="my-auto grid grid-cols-4 gap-3 opacity-55">
                        <div className="col-span-3 h-24 rounded-[12px] border border-border bg-surface/50 md:h-36" />
                        <div className="col-span-1 h-24 rounded-[12px] border border-border bg-surface/35 md:h-36" />
                      </div>
                      <span className="font-mono text-xs text-text-muted">
                        {item.label}
                      </span>
                    </div>
                  </div>
                  <figcaption className="mt-4 font-mono text-xs leading-[1.6] text-text-muted">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </RevealSection>

          {/* Next / Previous navigation */}
          <nav
            aria-label="Case study pagination"
            className="mt-16 grid grid-cols-1 gap-4 border-t border-border-subtle pt-10 sm:grid-cols-2"
          >
            <Link
              href={`/work/${previousProject.slug}`}
              className="theme-transition group flex min-h-[72px] flex-col justify-center rounded-[20px] border border-border bg-surface p-6 transition-colors hover:border-accent"
            >
              <span className="font-mono text-xs text-text-muted">
                &larr; Previous case study
              </span>
              <span className="mt-1.5 text-lg font-semibold text-text group-hover:text-accent-ink">
                {previousProject.title}
              </span>
            </Link>

            <Link
              href={`/work/${nextProject.slug}`}
              className="theme-transition group flex min-h-[72px] flex-col justify-center rounded-[20px] border border-border bg-surface p-6 text-left transition-colors hover:border-accent sm:text-right"
            >
              <span className="font-mono text-xs text-text-muted">
                Next case study &rarr;
              </span>
              <span className="mt-1.5 text-lg font-semibold text-text group-hover:text-accent-ink">
                {nextProject.title}
              </span>
            </Link>
          </nav>
        </div>
      </section>
    </article>
  );
}
