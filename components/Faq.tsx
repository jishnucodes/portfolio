"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqItems } from "@/data/faq";
import { useReducedMotionPref } from "@/lib/hooks";
import { RevealSection, SlideInLabel } from "@/components/MotionPrimitives";

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);
  const reduced = useReducedMotionPref();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-border-subtle py-20 md:py-28"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <RevealSection className="lg:col-span-4">
            <SlideInLabel>
              <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
                FAQ
              </p>
            </SlideInLabel>
            <h2
              id="faq-heading"
              className="mt-3 text-[32px] leading-[1.15] font-bold tracking-[-0.025em] text-text md:text-[44px]"
            >
              [Common questions]
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-text-muted">
              [Quick answers on scope, timelines, and working together.]
            </p>
          </RevealSection>

          <RevealSection className="flex flex-col gap-3 lg:col-span-8" delay={0.08}>
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              const buttonId = `${item.id}-button`;
              const panelId = `${item.id}-panel`;

              return (
                <div
                  key={item.id}
                  className="theme-transition rounded-[20px] border border-border bg-surface"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-text md:text-lg"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-bg-raised text-text transition-transform duration-300 ${
                          isOpen ? "rotate-45 text-accent-ink" : "rotate-0"
                        }`}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reduced ? 0.12 : 0.32,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6">
                          <p className="border-t border-border-subtle pt-4 text-base leading-[1.6] text-text-muted">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
