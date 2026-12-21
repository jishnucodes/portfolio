import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
        404 — Not Found
      </p>
      <h1 className="mt-4 text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-text md:text-[56px]">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-base leading-[1.6] text-text-muted">
        The case study or route you requested does not exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-[12px] bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
      >
        Return home
      </Link>
    </section>
  );
}
