"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { profile } from "@/data/profile";
import { useReducedMotionPref } from "@/lib/hooks";

export function Marquee() {
  const items = profile.techStack;
  const reduced = useReducedMotionPref();
  const trackRef = useRef<HTMLDivElement>(null);

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });

  const directionRef = useRef<number>(-1);

  useAnimationFrame((_, delta) => {
    if (reduced) return;

    const v = velocityFactor.get();
    if (v < -0.05) {
      directionRef.current = 1;
    } else if (v > 0.05) {
      directionRef.current = -1;
    }

    const baseSpeed = 4.5; // % per second
    const moveBy =
      directionRef.current * (baseSpeed + Math.min(28, Math.abs(v) * 6)) * (delta / 1000);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (val) => `${val}%`);

  if (reduced) {
    return (
      <section
        aria-label="Core technologies"
        className="border-b border-border-subtle bg-bg-raised/40 py-8"
      >
        <div className="site-container">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {items.map((tech) => (
              <span
                key={tech}
                className="theme-transition inline-flex min-h-[40px] items-center rounded-full border border-border bg-surface px-5 font-mono text-xs font-medium text-text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Core technologies"
      className="border-b border-border-subtle bg-bg-raised/40 py-8"
    >
      <div className="site-container">
        <div className="marquee-mask overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max items-center will-change-transform"
          >
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1 ? true : undefined}
                className="flex shrink-0 items-center gap-3 pr-3"
              >
                {items.map((tech) => (
                  <span
                    key={`${copyIdx}-${tech}`}
                    className="theme-transition inline-flex min-h-[40px] shrink-0 items-center rounded-full border border-border bg-surface px-5 font-mono text-xs font-medium text-text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
