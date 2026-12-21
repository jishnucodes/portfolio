"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { profile } from "@/data/profile";
import { HERO_EASE } from "@/lib/motion";
import { useFinePointer, useReducedMotionPref } from "@/lib/hooks";
import { usePreloaderState } from "@/components/PreloaderContext";
import { Magnetic } from "@/components/MotionPrimitives";

export function Hero() {
  const { isDone } = usePreloaderState();
  const finePointer = useFinePointer();
  const reduced = useReducedMotionPref();
  const enableParallax = finePointer && !reduced;

  const gridX = useMotionValue(0);
  const gridY = useMotionValue(0);
  const portraitX = useMotionValue(0);
  const portraitY = useMotionValue(0);

  const springGridX = useSpring(gridX, { stiffness: 120, damping: 24 });
  const springGridY = useSpring(gridY, { stiffness: 120, damping: 24 });
  const springPortraitX = useSpring(portraitX, { stiffness: 180, damping: 22 });
  const springPortraitY = useSpring(portraitY, { stiffness: 180, damping: 22 });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!enableParallax) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    gridX.set(nx * -14);
    gridY.set(ny * -14);
    portraitX.set(nx * 10);
    portraitY.set(ny * 10);
  };

  const handleMouseLeave = () => {
    gridX.set(0);
    gridY.set(0);
    portraitX.set(0);
    portraitY.set(0);
  };

  const shouldReveal = isDone || reduced;

  return (
    <section
      aria-label="Introduction"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-border-subtle pt-16 pb-20 md:pt-24 md:pb-28"
    >
      <motion.div
        aria-hidden="true"
        style={
          enableParallax ? { x: springGridX, y: springGridY } : undefined
        }
        className="hero-grid-bg pointer-events-none absolute -inset-4 opacity-60"
      />

      <div className="site-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : 12 }}
          transition={{ duration: 0.65, ease: HERO_EASE }}
          className="flex flex-wrap items-center gap-4"
        >
          <motion.div
            style={
              enableParallax
                ? { x: springPortraitX, y: springPortraitY }
                : undefined
            }
            className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full border border-border-strong bg-image-placeholder"
          >
            <Image
              src={profile.hero.portraitSrc}
              alt={profile.hero.portraitAlt}
              width={72}
              height={72}
              preload
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <div className="theme-transition inline-flex min-h-[36px] items-center gap-2.5 rounded-full border border-border bg-surface/90 px-4 py-1.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-status-online"
            />
            <span className="font-mono text-xs font-medium text-text">
              {profile.availability.status}
            </span>
          </div>
        </motion.div>

        <h1 className="mt-8 max-w-4xl text-[40px] leading-[1.1] font-bold tracking-[-0.035em] text-text md:text-[72px]">
          {profile.hero.headlineLines.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduced ? { opacity: 0 } : { y: "105%" }}
                animate={
                  shouldReveal
                    ? reduced
                      ? { opacity: 1 }
                      : { y: "0%" }
                    : reduced
                      ? { opacity: 0 }
                      : { y: "105%" }
                }
                transition={{
                  duration: reduced ? 0.35 : 0.9,
                  ease: HERO_EASE,
                  delay: reduced ? 0 : index * 0.12,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : 16 }}
          transition={{
            duration: 0.75,
            ease: HERO_EASE,
            delay: reduced ? 0 : 0.42,
          }}
          className="mt-6 max-w-2xl text-base leading-[1.6] text-text-muted md:text-[19px]"
        >
          {profile.hero.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : 16 }}
          transition={{
            duration: 0.75,
            ease: HERO_EASE,
            delay: reduced ? 0 : 0.54,
          }}
          className="mt-9 flex flex-wrap items-center gap-3.5"
        >
          <Magnetic>
            <Link
              href={profile.hero.primaryCta.href}
              className="inline-flex min-h-[46px] items-center justify-center rounded-[12px] bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              {profile.hero.primaryCta.label}
            </Link>
          </Magnetic>
          <Link
            href={profile.hero.secondaryCta.href}
            className="theme-transition inline-flex min-h-[46px] items-center justify-center rounded-[12px] border border-border bg-surface px-6 text-sm font-semibold text-text transition-colors hover:border-border-strong hover:bg-bg-raised"
          >
            {profile.hero.secondaryCta.label}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 14 }}
          animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : 14 }}
          transition={{
            duration: 0.75,
            ease: HERO_EASE,
            delay: reduced ? 0 : 0.66,
          }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <div className="flex items-center -space-x-2.5" aria-hidden="true">
            {profile.hero.socialProofAvatars.map((avatar) => (
              <span
                key={avatar.label}
                className="theme-transition inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-bg bg-image-placeholder font-mono text-[11px] font-medium text-text-muted"
              >
                {avatar.initials}
              </span>
            ))}
          </div>
          <p className="font-mono text-xs text-text-muted sm:text-[13px]">
            {profile.hero.socialProofText}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
