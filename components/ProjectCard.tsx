"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { Project } from "@/data/projects";
import { SECTION_REVEAL_TRANSITION, VIEWPORT_ONCE } from "@/lib/motion";
import { useFinePointer, useReducedMotionPref } from "@/lib/hooks";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isReversed = index % 2 === 1;
  const finePointer = useFinePointer();
  const reduced = useReducedMotionPref();
  const enableTilt = finePointer && !reduced;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 240, damping: 24 });
  const springRotateY = useSpring(rotateY, { stiffness: 240, damping: 24 });

  const handlePreviewMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 8);
    rotateX.set(py * -8);
  };

  const handlePreviewLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: reduced ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={SECTION_REVEAL_TRANSITION}
      whileHover={reduced ? undefined : { y: -4 }}
      className="theme-transition group rounded-[24px] border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent md:p-8"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div
          className={`flex flex-col justify-between gap-6 lg:col-span-5 ${
            isReversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div>
            <span className="font-mono text-xs font-medium tracking-wider text-accent-ink">
              {project.counter}
            </span>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-text md:text-[28px] md:leading-[1.2]">
              {project.title}
            </h3>
            <p className="mt-3 text-base leading-[1.6] text-text-muted">
              {project.tagline}
            </p>
          </div>

          <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-border-subtle bg-bg-raised px-3.5 py-1 font-mono text-xs text-text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-accent px-5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              <span>View case study</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-transition inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-border bg-bg-raised px-4 text-sm font-medium text-text transition-colors hover:border-border-strong"
            >
              <span>GitHub</span>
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
          </div>
        </div>

        <Link
          href={`/work/${project.slug}`}
          aria-label={`Open case study for ${project.title}`}
          data-cursor="view"
          className={`block lg:col-span-7 ${
            isReversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div
            onMouseMove={handlePreviewMove}
            onMouseLeave={handlePreviewLeave}
            style={{ perspective: 900 }}
          >
            <motion.div
              layoutId={reduced ? undefined : `project-frame-${project.slug}`}
              style={
                enableTilt
                  ? {
                      rotateX: springRotateX,
                      rotateY: springRotateY,
                      transformStyle: "preserve-3d",
                    }
                  : undefined
              }
              className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border bg-image-placeholder transition-colors duration-300 group-hover:border-border-strong"
            >
              <div className="flex h-full w-full flex-col justify-between p-5 md:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  </div>
                  <span className="font-mono text-[11px] text-text-muted">
                    16 : 10
                  </span>
                </div>

                <div className="my-auto grid grid-cols-3 gap-3 opacity-60">
                  <div className="col-span-2 h-20 rounded-[12px] border border-border bg-surface/50" />
                  <div className="col-span-1 h-20 rounded-[12px] border border-border bg-surface/35" />
                  <div className="col-span-3 h-10 rounded-[10px] border border-border-subtle bg-bg/40" />
                </div>

                <p className="font-mono text-xs text-text-muted">
                  {project.screenshotLabel}
                </p>
              </div>
            </motion.div>
          </div>
        </Link>
      </div>
    </motion.article>
  );
}
