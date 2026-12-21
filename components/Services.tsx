"use client";

import { services } from "@/data/services";
import {
  CountUpNumber,
  RevealSection,
  SlideInLabel,
} from "@/components/MotionPrimitives";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-border-subtle py-20 md:py-28"
    >
      <div className="site-container">
        <RevealSection className="max-w-2xl">
          <SlideInLabel>
            <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
              Services
            </p>
          </SlideInLabel>
          <h2
            id="services-heading"
            className="mt-3 text-[32px] leading-[1.15] font-bold tracking-[-0.025em] text-text md:text-[44px]"
          >
            [Capabilities across the stack]
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-text-muted md:text-[18px]">
            [Focused engineering engagements structured around shipping reliable software quickly.]
          </p>
        </RevealSection>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, idx) => (
            <RevealSection key={service.id} delay={idx * 0.06}>
              <article className="theme-transition flex h-full flex-col justify-between rounded-[22px] border border-border bg-surface p-7 md:p-8">
                <div>
                  <CountUpNumber
                    target={idx + 1}
                    className="font-mono text-xs font-medium tracking-wider text-accent-ink"
                  />
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-text md:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base leading-[1.6] text-text-muted">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-col gap-2 border-t border-border-subtle pt-5">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 font-mono text-xs text-text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
