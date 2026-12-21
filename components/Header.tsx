"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { profile } from "@/data/profile";
import { useTheme } from "@/components/ThemeProvider";
import { Magnetic } from "@/components/MotionPrimitives";
import { useReducedMotionPref } from "@/lib/hooks";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const reduced = useReducedMotionPref();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (menuOpen) return;
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > 96 && latest > previous) {
      setHidden(true);
    } else if (latest < previous || latest <= 96) {
      setHidden(false);
    }
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{
          duration: reduced ? 0.15 : 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="theme-transition sticky top-0 z-40 border-b border-border-subtle bg-bg/85 backdrop-blur-md"
      >
        <div className="site-container flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center font-sans text-base font-semibold tracking-tight text-text transition-colors hover:text-accent"
          >
            {profile.brandMark}
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {profile.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center rounded-[12px] px-3.5 text-sm font-medium text-text-muted transition-colors hover:text-text"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "light"}
              className="theme-transition inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] border border-border bg-surface text-text-muted transition-colors hover:border-border-strong hover:text-text"
            >
              {theme === "dark" ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <Magnetic className="hidden md:inline-flex">
              <Link
                href="/#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[12px] bg-accent px-5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Get in touch
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="theme-transition inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] border border-border bg-surface text-text md:hidden"
            >
              {menuOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {menuOpen && (
        <div
          id="mobile-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-bg px-8 py-6 md:hidden"
        >
          <div className="flex h-14 items-center justify-between">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center font-sans text-base font-semibold text-text"
            >
              {profile.brandMark}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] border border-border bg-surface text-text"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="flex flex-col gap-3">
            {profile.navLinks.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[52px] items-center justify-between border-b border-border-subtle py-3 text-2xl font-semibold tracking-tight text-text transition-colors hover:text-accent"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-text-muted">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-4 pb-4">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[12px] bg-accent px-5 text-base font-semibold text-accent-foreground"
            >
              Get in touch
            </Link>
            <p className="font-mono text-xs text-text-muted">
              {profile.availability.status} · {profile.availability.location}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
