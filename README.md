# Forbes Middle East

A responsive front-end build of the Forbes Middle East design, from Figma to Next.js. It's a static-first news site with a home page, category listings, and article pages, all rendered from typed data files.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict)
- Tailwind CSS v4, CSS-first. Design tokens live in `@theme` (`src/app/globals.css`)
- pnpm, Node 22+

## Getting started

Assumes Node 22+ and pnpm (`npm i -g pnpm`).

```bash
pnpm install
pnpm dev            # dev server on http://localhost:3000
```

Production build:

```bash
pnpm build
pnpm start          # serves the optimized build on :3000
```

Other scripts:

```bash
pnpm check          # typecheck, lint, duplication (run before committing)
pnpm dead-code      # unused files and exports (knip)
pnpm format         # prettier
```

## Project structure

```
src/
  app/            routes, metadata, sitemap.ts, robots.ts, OG images, 404
  components/
    ui/           primitives (logo, badge, icons, container)
    cards/        article, video, podcast, overlay cards
    sections/     home-page sections and the shared listing grid
    layout/       header, footer, theme and AOS providers
    article/      article body renderer and byline
    seo/          JSON-LD
  data/           articles, categories, navigation (the source of truth)
  lib/            helpers: cn(), date formatting, structured data, site config
  types/          shared TypeScript types
```

Routing. Categories and articles are each a single dynamic route, `app/[category]` and `app/[category]/[article]`, generated from `src/data/categories.ts`. Adding an article is a data edit, not a new file. Everything is prerendered (SSG) with ISR (`revalidate` is 5 min), and unknown URLs fall through to the 404.

## Assumptions

- Content is placeholder from the Figma. Each article has its own title, date, image, and URL, but they share one sample body, written as CMS-style content blocks (paragraphs, headings, lists, quotes). Swapping in a real CMS later is a data change, not a rewrite.
- The Figma is desktop-only, so tablet and mobile are derived by reduction. Base styles are mobile, `md:` is tablet, `lg:` is the desktop frame.
- There's no backend. `src/data` is the source of truth, and the byline (Guy Hawkins) is dummy, matching the design.

## Decisions and trade-offs

- Prebuilt, not on-demand. `dynamicParams = false` makes every page static HTML. That's great for speed and SEO, but genuinely new content needs a rebuild, or waits for the 5-minute ISR window.
- Tokens over magic values. Colors, spacing, and type live in `@theme`, and components don't hardcode hex or px. That discipline is also what made dark mode a small variable override, class-based, with an anti-flash script, and it respects `prefers-reduced-motion`.
- SEO is built in, not bolted on. Metadata API per route, JSON-LD (CollectionPage, NewsArticle, BreadcrumbList), dynamic OpenGraph images, `sitemap.xml`, and `robots.txt`.
- AOS for scroll animations. One small library instead of a hand-rolled observer, and it's disabled automatically under reduced-motion.
- The Menu" in the top bar stays presentational to match the design, since the primary nav already lists every section there is nothing more for it to open.
- Guardrails on by default. Strict TS, ESLint (jsx-a11y and sonarjs), duplication (jscpd), and dead-code (knip) checks, wired into a pre-commit hook.
