# Developer Portfolio

A dark-first, interactive developer portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lenis**, and **GSAP ScrollTrigger**.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript check
npm run build       # Production build
npm start           # Serve production build locally
```

## Editing Content & Theme

All personal copy, projects, services, process steps, resume entries, and FAQ items live in `data/` so you do not need to touch UI components:

- `data/profile.ts` — Name, hero lines, intro pillars, tech stack, about bio, contact links, and SEO metadata (`seo.siteUrl` should be updated to your production domain).
- `data/projects.ts` — Four case studies driving both the Selected Work cards and `/work/[slug]` pages.
- `data/services.ts` — Four service cards.
- `data/process.ts` — Four process steps (`Discover`, `Design`, `Build`, `Launch`).
- `data/experience.ts` — Three experience/resume rows.
- `data/faq.ts` — Four FAQ accordion items.

### Portraits & Images

Replace the placeholder files in `public/images/` with your real photos:

- `public/images/portrait-formal.jpg` — Square circular portrait in the Hero (`72px`).
- `public/images/portrait-casual.jpg` — Portrait in the About section (`4:5` aspect ratio).

### Swapping the Accent Color

In `app/globals.css`, update the single `--accent` CSS variable in `:root` (for example `#818CF8`, `#22D3A5`, `#F59E0B`, or `#38BDF8`). Light-mode text contrast (`--accent-ink`) derives automatically from `--accent`.

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new) (Next.js preset is detected automatically).
3. Update `profile.seo.siteUrl` in `data/profile.ts` to your deployed domain so `sitemap.xml`, `robots.txt`, and Open Graph URLs resolve accurately.
4. Deploy.
