"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/data/process";
import { useReducedMotionPref } from "@/lib/hooks";
import {
  CountUpNumber,
  RevealSection,
  SlideInLabel,
} from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const cardsContainer = cardsRef.current;
    if (!section || !cardsContainer) return;

    const fills = gsap.utils.toArray<HTMLElement>(
      cardsContainer.querySelectorAll("[data-process-fill]")
    );

    if (reduced) {
      fills.forEach((el) => gsap.set(el, { scaleX: 1 }));
      return;
    }

    const mm = gsap.matchMedia();

    // Desktop: pin the section and advance all 4 progress bars smoothly on scroll
    mm.add("(min-width: 1024px)", () => {
      gsap.set(fills, { scaleX: 0, transformOrigin: "left center" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80px",
          end: "+=1100",
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              processSteps.length - 1,
              Math.floor(self.progress * processSteps.length)
            );
            setActiveStep((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      fills.forEach((fill, index) => {
        tl.to(fill, {
          scaleX: 1,
          duration: 1,
          ease: "none",
        }, index);
      });
    });

    // Tablet/Mobile: no pin; fill each step's line as it enters the viewport
    mm.add("(max-width: 1023px)", () => {
      gsap.set(fills, { scaleX: 0, transformOrigin: "left center" });

      fills.forEach((fill) => {
        gsap.to(fill, {
          scaleX: 1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: fill,
            start: "top 85%",
            once: true,
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-border-subtle bg-bg-raised/40 py-20 md:py-24"
    >
      <div className="site-container">
        <RevealSection className="max-w-2xl">
          <SlideInLabel>
            <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
              Process
            </p>
          </SlideInLabel>
          <h2
            id="process-heading"
            className="mt-3 text-[32px] leading-[1.15] font-bold tracking-[-0.025em] text-text md:text-[44px]"
          >
            [From first call to production]
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-text-muted md:text-[18px]">
            [A repeatable four-stage cadence that keeps scope clear and momentum steady.]
          </p>
        </RevealSection>

        <div
          ref={cardsRef}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {processSteps.map((item, idx) => {
            const isHighlighted = !reduced && activeStep === idx;

            return (
              <article
                key={item.id}
                className={`theme-transition flex flex-col justify-between rounded-[22px] border bg-surface p-6 transition-colors duration-300 ${
                  isHighlighted ? "border-accent" : "border-border"
                }`}
              >
                <div>
                  <div
                    aria-hidden="true"
                    className="mb-6 h-[2px] w-full overflow-hidden rounded-full bg-border"
                  >
                    <div
                      data-process-fill
                      className="h-full w-full origin-left bg-accent will-change-transform"
                    />
                  </div>

                  <CountUpNumber
                    target={idx + 1}
                    className="font-mono text-xs font-medium tracking-wider text-accent-ink"
                  />
                  <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-text">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-[1.6] text-text-muted">
                    {item.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-border-subtle pt-4 font-mono text-xs text-text-muted">
                  {item.deliverable}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
