# Sagar Babar website

Next.js 16.5 (App Router, Cache Components) · React 19.3 · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui · Playwright.

## Setup

```bash
nvm use            # Node 20.9+ (see .nvmrc)
npm install
cp .env.example .env.local
npx playwright install chromium   # once, for e2e tests
npm run dev
```

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Dev server on :3000 |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint (next/core-web-vitals + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:e2e` | Playwright smoke tests (reuses a running dev server locally) |
| `npm run check` | lint + typecheck + build (what CI runs) |

## Structure

```
app/              Routes (App Router)
components/ui/    shadcn primitives (add more with `npx shadcn@latest add <name>`)
lib/              utils (cn), site-config (SITE_URL, socials)
tests/            Playwright specs
docs/             SEO PRD, competitor analysis, main pages, tech-stack comparison
```

## Notes

- Cache Components is on: route segment configs such as `export const dynamic` are not supported. Use `'use cache'` + `cacheLife` instead (see `node_modules/next/dist/docs`).
- Security headers are set in `next.config.ts`.
- CI (`.github/workflows/ci.yml`) runs lint, typecheck and build on every push and PR. Deployment is not configured yet, because the hosting target is still to be decided.
