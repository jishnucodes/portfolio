"use client";

import Image from "next/image";
import { profile } from "@/data/profile";
import { RevealSection, SlideInLabel } from "@/components/MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border-subtle py-20 md:py-28"
    >
      <div className="site-container">
        <RevealSection>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-[20px] border border-border bg-image-placeholder">
                <Image
                  src={profile.about.portraitSrc}
                  alt={profile.about.portraitAlt}
                  width={640}
                  height={800}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <SlideInLabel>
                <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
                  About
                </p>
              </SlideInLabel>
              <h2
                id="about-heading"
                className="mt-3 text-[32px] leading-[1.15] font-bold tracking-[-0.025em] text-text md:text-[44px]"
              >
                {profile.about.heading}
              </h2>

              <div className="mt-6 flex flex-col gap-5 text-base leading-[1.6] text-text-muted md:text-[18px]">
                {profile.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] tracking-widest text-text-muted uppercase">
                    Location
                  </p>
                  <p className="mt-1 font-mono text-sm text-text">
                    {profile.about.locationLabel}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-widest text-text-muted uppercase">
                    Availability
                  </p>
                  <p className="mt-1 font-mono text-sm text-text">
                    {profile.about.availabilityLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
