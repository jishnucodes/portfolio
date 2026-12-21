"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useReducedMotionPref } from "@/lib/hooks";
import { usePreloaderState } from "@/components/PreloaderContext";

export function Preloader() {
  const { isDone, markDone } = usePreloaderState();
  const reduced = useReducedMotionPref();
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (isDone) return;

    if (reduced) {
      const timer = window.setTimeout(() => {
        markDone();
      }, 150);
      return () => window.clearTimeout(timer);
    }

    let rafId = 0;
    let exitTimer = 0;
    const duration = 700;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Slight easing for organic counter cadence
      const eased = 1 - Math.pow(1 - t, 2.2);
      const next = Math.min(100, Math.round(eased * 100));
      setPercent(next);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setExiting(true);
        exitTimer = window.setTimeout(() => {
          markDone();
        }, 520);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
    };
  }, [isDone, markDone, reduced]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="site-preloader"
          aria-hidden="true"
          initial={{ opacity: 1, y: 0 }}
          animate={
            exiting
              ? { y: "-100%", opacity: 1 }
              : { y: 0, opacity: 1 }
          }
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0.2 : 0.65,
            ease: [0.2, 0.7, 0.2, 1],
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-bg px-8 py-8 text-text"
        >
          <div className="flex items-center justify-between">
            <span className="font-sans text-sm font-semibold tracking-tight text-text md:text-base">
              {profile.brandMark}
            </span>
            <span className="font-mono text-xs text-text-muted md:text-sm">
              {profile.yearLabel}
            </span>
          </div>

          <div className="flex flex-col items-start">
            <div className="overflow-hidden">
              <motion.span
                animate={exiting && !reduced ? { y: "-105%" } : { y: "0%" }}
                transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                className="block font-mono text-[clamp(5.5rem,22vw,18.75rem)] leading-[0.88] font-bold tracking-[-0.05em] text-text tabular-nums"
              >
                {String(reduced ? 100 : percent).padStart(2, "0")}
              </motion.span>
            </div>

            <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-border">
              <div
                className="h-full w-full origin-left bg-accent transition-transform duration-75"
                style={{
                  transform: `scaleX(${(reduced ? 100 : percent) / 100})`,
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-text-muted">
              {profile.role}
            </span>
            <span className="font-mono text-xs text-accent">
              {reduced ? 100 : percent}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
