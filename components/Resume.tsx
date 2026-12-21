"use client";

import { experience } from "@/data/experience";
import { RevealSection, SlideInLabel } from "@/components/MotionPrimitives";

export function Resume() {
  return (
    <section
      id="experience"
      aria-labelledby="resume-heading"
      className="border-t border-border-subtle bg-bg-raised/40 py-20 md:py-28"
    >
      <div className="site-container">
        <RevealSection className="max-w-2xl">
          <SlideInLabel>
            <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
              Experience
            </p>
          </SlideInLabel>
          <h2
            id="resume-heading"
            className="mt-3 text-[32px] leading-[1.15] font-bold tracking-[-0.025em] text-text md:text-[44px]"
          >
            [Recent roles &amp; impact]
          </h2>
        </RevealSection>

        <div className="mt-12 divide-y divide-border-subtle border-y border-border-subtle">
          {experience.map((item, idx) => (
            <RevealSection key={item.id} delay={idx * 0.06}>
              <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <p className="font-mono text-sm font-medium text-accent-ink">
                    {item.dates}
                  </p>
                  <p className="mt-1 font-mono text-xs text-text-muted">
                    {item.location}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-tight text-text">
                      {item.role}
                    </h3>
                    <span className="font-mono text-sm text-text-muted">
                      · {item.company}
                    </span>
                  </div>

                  <ul className="mt-4 flex flex-col gap-2.5 text-base leading-[1.6] text-text-muted">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-border-strong"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
