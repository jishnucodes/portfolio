"use client";

import { profile } from "@/data/profile";
import {
  CountUpNumber,
  RevealSection,
} from "@/components/MotionPrimitives";

export function Intro() {
  return (
    <section
      aria-label="Core principles"
      className="border-b border-border-subtle py-16 md:py-20"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {profile.introPillars.map((pillar, idx) => (
            <RevealSection key={pillar.index} delay={idx * 0.08}>
              <div className="theme-transition flex h-full flex-col gap-3 rounded-[20px] border border-border-subtle bg-bg-raised/60 p-6">
                <CountUpNumber
                  target={idx + 1}
                  className="font-mono text-xs font-medium tracking-wider text-accent-ink"
                />
                <h2 className="text-xl font-semibold tracking-tight text-text">
                  {pillar.title}
                </h2>
                <p className="text-base leading-[1.6] text-text-muted">
                  {pillar.description}
                </p>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
