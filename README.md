# Sagar Babar website

The website of **Sagar Babar**, a Marathi entrepreneurship and business coach. It sells his online courses (hosted on Graphy at `course.sagarbabar.com`), his 6-month mentorship program and a free WhatsApp community, and will grow into a Marathi business-learning hub (topics, schemes, licences, business ideas, tools and templates).

This repository is a ground-up rebuild of the live site at **https://sagarbabar.com**. The live site is a client-rendered React app that search engines can't read well. This version renders pages on the server for SEO.

- **Design reference:** [THEME.md](THEME.md) has every colour, font, size, spacing value and animation.
- **Rules for AI coding agents:** [AGENTS.md](AGENTS.md).

---

## Contents

1. [Tech stack](#tech-stack)
2. [Getting started](#getting-started)
3. [Scripts](#scripts)
4. [Project structure](#project-structure)
5. [Routes](#routes)
6. [How things work](#how-things-work)
7. [Editing common things](#editing-common-things)
8. [SEO](#seo)
9. [Testing and CI](#testing-and-ci)
10. [Conventions](#conventions)
11. [Planning docs and page content (local only)](#planning-docs-and-page-content-local-only)
12. [Status and next steps](#status-and-next-steps)

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | **Next.js 16.5** (App Router, **Cache Components** on, partial prefetching, Turbopack) |
| UI | **React 19.3**, **TypeScript 5** (strict) |
| Styling | **Tailwind CSS 4.3** (CSS-first config in `app/globals.css`), `tw-animate-css` |
| Components | shadcn/ui setup (`components.json`, Radix Slot, `class-variance-authority`, `clsx`, `tailwind-merge`) |
| Animation | `motion` (Framer Motion successor), `lenis` smooth scrolling |
| Icons | `lucide-react` |
| Charts (for upcoming calculators) | `recharts` |
| Fonts | `next/font/google`: Inter, Manrope, Bebas Neue, Instrument Serif (see [THEME.md](THEME.md#2-fonts)) |
| Testing | Playwright (smoke tests) |
| Linting | ESLint 10 with `eslint-config-next` (core web vitals and TypeScript) |
| CI | GitHub Actions: lint, typecheck, build |
| Course platform | Graphy, at `course.sagarbabar.com` (checkout, login, course access) |

---

## Getting started

**Requirements:** Node.js 20.9 or newer (`.nvmrc` pins 20) and npm.

```bash
nvm use                            # Node 20
npm install
cp .env.example .env.local         # then fill in values
npx playwright install chromium    # once, only for e2e tests
npm run dev                        # http://localhost:3000
```

### Environment variables (`.env.example`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp support number for the floating help button (digits with country code). Empty: the button opens the free WhatsApp Growth Community page |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used in the sitemap, robots, llms.txt and RSS. Default `https://sagarbabar.com` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_POSTHOG_KEY` | Analytics (not wired up yet) |
| `LEAD_WEBHOOK_URL` | Server-side lead capture endpoint (not wired up yet) |
| `INDEXNOW_KEY` | IndexNow submissions (not wired up yet) |
| `TAILARK_API_KEY` | Optional: Tailark Pro shadcn registry |

`.env.local` is git-ignored; only `.env.example` is committed.

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server on :3000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:e2e` | Playwright smoke tests (reuses a running dev server locally) |
| `npm run check` | lint + typecheck + build (the same steps as CI) |

> Next.js 16 allows **one `next dev` per project folder**. If a dev server is already running, the tests reuse it. To test a production build alongside it, run `npx next start -p 3010` after `npm run build`.

---

## Project structure

```
app/
├── layout.tsx            Root layout: fonts (Inter, Manrope…), smooth scroll
├── page.tsx              Home page
├── globals.css           Tailwind theme tokens, header frost, button animation
├── i18n.tsx              EN / मराठी language provider and dictionary
├── favicon.ico, icon.png, apple-icon.png   Site icons (Sagar Babar signature)
├── robots.ts             /robots.txt
├── sitemap.ts            /sitemap.xml
├── llms.txt/route.ts     /llms.txt (guide for AI assistants)
└── rss.xml/route.ts      /rss.xml (feed, ready for posts)

components/
├── layout/               Site-wide pieces
│   ├── Header.tsx        hostcloud-style header + mega-menu + mobile menu
│   ├── Footer.tsx        dealplexus-style footer (black)
│   ├── WhatsAppButton.tsx  Floating WhatsApp help button (every page)
│   ├── BackToTop.tsx, SmoothScroll.tsx, CurrentYear.tsx
├── home/                 Home page design ("series" look)
│   ├── SeriesHeroSection.tsx, SeriesHero.tsx, SeriesRoot.tsx, CustomCursor.tsx, fx.tsx, data.ts, series.css
│   └── sections/         About, Excellence, Expertise, HowIHelp, Stage, Courses, CourseCard,
│                         CourseModal, CoursePoster, Audience, Reviews, FinalCta, Rail, Scene,
│                         SeriesSections, sectionFx, progress, data
└── ui/                   shadcn primitives (button)

lib/
├── navigation.ts         Header menus, footer groups, social links (one source for both)
├── site-config.ts        SITE_URL, site name, course platform URL, contact email, social profiles
└── utils.ts              cn() class merger

public/                   Logos (logo-white.png, logo-black.png) and images/
tests/smoke.spec.ts       Playwright smoke tests
.github/workflows/ci.yml  CI pipeline
```

---

## Routes

| Route | Status | Notes |
|---|---|---|
| `/` | ✅ Built | Home page |
| `/robots.txt` | ✅ Built | Allows AI search bots (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot); blocks training-only crawlers (Bytespider, CCBot) |
| `/sitemap.xml` | ✅ Built | Lists existing pages only (home for now) |
| `/llms.txt` | ✅ Built | Plain-text summary of Sagar, the courses (real prices and checkout links) and contact details |
| `/rss.xml` | ✅ Built | Valid RSS 2.0 feed with no items yet |
| Everything else in the menus | ⏳ Planned | About 70 main pages and 470+ content pages are planned. Menu links to them return 404 until built |

Unknown URLs return a real **404**. The live site returns 200 for everything, which hurts SEO.

---

## How things work

### Header and footer
- **Header** (`components/layout/Header.tsx`):
  - transparent at the top, turning into a dark frosted bar after about 100px of scroll (pure CSS scroll-driven animation)
  - hover or focus mega-menus with icon tiles and descriptions
  - a CSS-checkbox mobile menu with expandable groups
  - closes a dropdown after a link click
  - any section marked `data-nav-light` switches the header to the black logo and dark text
- **Footer** (`components/layout/Footer.tsx`): black, using the DealPlexus layout. Brand block with contact and social links, 4 link columns, earnings disclaimer, then a bottom bar with Sitemap, Robots, LLMs, RSS and a stat pill.
- **Shared data:** both read from **`lib/navigation.ts`**.

### Languages (EN / मराठी)
- `app/i18n.tsx` provides `useLanguage()` → `{ lang, setLang, t }`.
- The dictionary uses the **English text itself as the key**. If a Marathi translation is missing, the English shows.
- The choice is saved in `localStorage` (`sagar-lang`). On first visit it's detected from the browser language.
- Switching is client-side only, so Marathi has no separate URLs yet. Real `/mr/...` pages are planned for SEO.

### Home page
- The cinematic "series" design lives in `components/home/`.
- `SeriesRoot` loads the homepage fonts and styles and wraps both the hero and the sections.
- Section text and data are in `components/home/sections/data.ts`.

### Conditional pages
Some pages exist only once Sagar confirms them: workshops, newsletter, ventures, careers and affiliate terms. They're flagged `conditional` in `lib/navigation.ts` and hidden while `SHOW_CONDITIONAL_PAGES = false`.

---

## Editing common things

| I want to… | Edit |
|---|---|
| Change a menu or footer link | `lib/navigation.ts` |
| Add a Marathi translation | the `mr` dictionary in `app/i18n.tsx` (key = exact English text) |
| Change a brand colour or font token | `app/globals.css` (and update [THEME.md](THEME.md)) |
| Change home page copy or numbers | `components/home/sections/data.ts` and `components/home/data.ts` |
| Set the WhatsApp support number | `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` / hosting env |
| Change contact email or social links | `lib/site-config.ts` (and `socialLinks` in `lib/navigation.ts`) |
| Add a page to the sitemap | `app/sitemap.ts` |
| Add a blog post or episode to RSS | the `items` array in `app/rss.xml/route.ts` |
| Update the AI summary | `app/llms.txt/route.ts` |
| Change the favicon | replace `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` |
| Show conditional pages | set `SHOW_CONDITIONAL_PAGES = true` in `lib/navigation.ts` |

---

## SEO

**Built:**
- server rendering
- real 404s
- `robots.txt`, `sitemap.xml`, `llms.txt` and `rss.xml`
- favicon and Apple touch icon
- security headers (`next.config.ts`)

**Still to build** (the plan lives in the local `docs/` folder):
- per-page metadata (titles, canonicals, Open Graph)
- JSON-LD schema (Person, Course, FAQ, Breadcrumb)
- `/mr` Marathi pages with hreflang
- analytics
- a Devanagari font

**Search strategy, in short:** win Marathi-language searches that competitors (Netbhet, Udyojak.org, Marathi blogs) serve poorly, such as "business course in marathi", "व्यवसाय कसा सुरू करावा", "business model canvas in marathi" and "startup in marathi", and link every content page to a course.

---

## Testing and CI

- **Smoke tests** (`tests/smoke.spec.ts`): the home page loads with a title, unknown paths return 404, and security headers are set.
- **CI** (`.github/workflows/ci.yml`): on push to `main` and on pull requests, runs `npm ci`, lint, typecheck and build.
- **Deployment:** not configured yet; the hosting target is still to be decided.

---

## Conventions

- **Next.js 16 with Cache Components:** route segment configs like `export const dynamic` are **not supported**. Use `'use cache'` with `cacheLife` instead. Read `node_modules/next/dist/docs/` before using a Next.js API (see [AGENTS.md](AGENTS.md)).
- **Imports:** use the `@/` alias (`@/components/...`, `@/lib/...`, `@/app/i18n`).
- **Components:** site-wide pieces go in `components/layout`, home page pieces in `components/home`, shadcn primitives in `components/ui`.
- **Copy:** no em dashes (—). Write in plain, specific language. Never invent facts, numbers or testimonials.
- **Mobile first:** the client reviews on a phone first. Keep text readable without scroll fades on mobile, and no glows or shadows behind text.
- **Before committing:** `npm run check` must pass (lint 0 errors, typecheck, build).
- **`AGENTS.md` changes:** `next dev` rewrites this file (it re-adds em dashes). Leave that change uncommitted.

---

## Planning docs and page content (local only)

Two folders are **git-ignored on purpose** and exist only on the development machine:

| Folder | Contains |
|---|---|
| `docs/` | SEO PRD (544-page plan), competitor research (Marathi sites, Warikoo, WebVeda), keyword map, main-pages and navigation plan, tech-stack comparison, content fact sheet and voice guide, case-study template, Sagar's to-do list |
| `content/pages/` | Draft copy for 79 pages (one Markdown file per page, 2,000–3,000 words each, DealPlexus ATIDCOA format) |

Back these folders up separately (cloud drive or a private repo). They aren't in git.

---

## Status and next steps

**Done:**
- project setup and CI
- home page, header (mega-menu) and footer
- favicon
- robots, sitemap, llms.txt and RSS
- unused code removed

**Next:**
1. Build the main pages (courses, mentorship, about, topic hubs…) from the drafts in `content/pages/`.
2. Add per-page metadata and JSON-LD schema.
3. Add a Devanagari font and real `/mr` pages.
4. Wire up analytics and lead capture.
5. Choose hosting and add a deploy workflow.
6. Fill the placeholders in the copy with Sagar (stories, fees, refund rules, photos, consented testimonials).

**Live site for reference:** https://sagarbabar.com. Courses: https://course.sagarbabar.com.
