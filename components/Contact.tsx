"use client";

import { profile } from "@/data/profile";
import {
  Magnetic,
  RevealSection,
  SlideInLabel,
} from "@/components/MotionPrimitives";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border-subtle py-20 md:py-28"
    >
      <div className="site-container">
        <RevealSection>
          <div className="theme-transition rounded-[24px] border border-border bg-surface p-8 md:p-14">
            <SlideInLabel>
              <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
                Contact
              </p>
            </SlideInLabel>
            <h2
              id="contact-heading"
              className="mt-4 max-w-2xl text-[32px] leading-[1.12] font-bold tracking-[-0.03em] text-text md:text-[44px]"
            >
              {profile.contact.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.6] text-text-muted md:text-[18px]">
              {profile.contact.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[12px] bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <span>{profile.contact.emailLabel}</span>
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
                </a>
              </Magnetic>

              <a
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-transition inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[12px] border border-border bg-bg-raised px-5 text-sm font-medium text-text transition-colors hover:border-border-strong"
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

              <a
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-transition inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[12px] border border-border bg-bg-raised px-5 text-sm font-medium text-text transition-colors hover:border-border-strong"
              >
                <span>LinkedIn</span>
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
        </RevealSection>
      </div>
    </section>
  );
}
