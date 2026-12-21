import { profile } from "@/data/profile";

export function Footer() {
  const year = 2026;

  return (
    <footer className="theme-transition border-t border-border-subtle bg-bg">
      <div className="site-container flex flex-col items-start justify-between gap-4 py-10 sm:flex-row sm:items-center">
        <p className="font-mono text-xs text-text-muted">
          &copy; {year} {profile.footer.copyrightName}. All rights reserved.
        </p>
        <p className="font-mono text-xs text-text-muted">
          {profile.footer.builtWith}
        </p>
      </div>
    </footer>
  );
}
