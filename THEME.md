# Theme: Sagar Babar website

The single reference for colours, fonts, sizes, spacing, effects and motion. Every value here is taken from the code. When you change a value in the code, update this file in the same commit.

**Look and feel:** a cinematic, "streaming series" style in two modes.
- **Dark (default):** near-black background (`ink`), warm off-white text (`bone`), crimson accent.
- **Light:** pure white background, near-black text, the same crimson slightly deeper.

Photos, posters and dark cards look the same in both modes. Header dropdowns, the mobile menu and the footer follow the mode.

**Where the values live:**

| What | File |
|---|---|
| Colour tokens (both modes), font tokens, keyframes, header frost, menu icons, button animation | [app/globals.css](app/globals.css) |
| Font loading (root), no-flash theme script | [app/layout.tsx](app/layout.tsx) |
| Theme switch logic (`useMode`, `setMode`) | [lib/theme.ts](lib/theme.ts) |
| Homepage design system (fonts, grain, glass, gutter, shimmer, outline text) | [components/home/series.css](components/home/series.css), [components/home/SeriesRoot.tsx](components/home/SeriesRoot.tsx) |
| Section colour palettes and copy | [components/home/sections/data.ts](components/home/sections/data.ts) |
| Header, mega-menu, theme toggle | [components/layout/Header.tsx](components/layout/Header.tsx), [lib/navigation.ts](lib/navigation.ts) |
| Footer | [components/layout/Footer.tsx](components/layout/Footer.tsx) |
| Shared motion easing, desktop check | [components/home/fx.tsx](components/home/fx.tsx) |
| Horizontal sliders (`DragRail`, `useMouseDrag`) | [components/home/sections/Rail.tsx](components/home/sections/Rail.tsx) |
| Header, footer, language provider and back-to-top (every page) | [app/layout.tsx](app/layout.tsx) |
| Legal pages (privacy, terms, refund, disclaimer, AI policy) | [components/legal/LegalDocument.tsx](components/legal/LegalDocument.tsx), data in [lib/legal/](lib/legal/) |

---

## 1. Colours

### 1.1 Theme tokens (switch with the mode)

These are CSS variables in `app/globals.css`, exposed as Tailwind colours. Dark values sit on `:root`; light values on `html[data-mode="light"]`.

| Token | Dark | Light | Class examples | Used for |
|---|---|---|---|---|
| `ink` | `#07070a` | `#ffffff` | `bg-ink` | Page background (`--background`) |
| `ink-2` | `#0e0e13` | `#f7f7f8` | `bg-ink-2` | Cards and panels on the page, dark dropdown |
| `ink-3` | `#16161d` | `#efeff1` | `bg-ink-3` | Hover and raised cards |
| `bone` | `#f4f1ec` | `#16141a` | `text-bone` | Main text (`--foreground`) |
| `mist` | `#a7a6ad` | `#57555e` | `text-mist` | Secondary text |
| `smoke` | `#6d6c75` | `#8b8993` | `text-smoke` | Muted labels, captions |
| `crimson-2` | `#ff3d5a` | `#d81e3a` | `text-crimson-2` | Bright accent: kickers, highlights, focus ring, links |
| `veil` | `#ffffff` | `#000000` | `border-veil/10`, `bg-veil/[0.05]` | Borders, dividers and hover overlays on the page |

### 1.2 Fixed colours (same in both modes)

| Token | Hex | Used for |
|---|---|---|
| `crimson` | `#e5132b` | **Brand accent**: primary buttons, active language segment, selection |
| `blaze-deep` | `#b30f22` | Dark crimson: button gradient ends |
| `paper` | `#f4f1ec` | Text on photos, posters and dark cards |
| `haze` | `#a7a6ad` | Secondary text on photos, posters and dark cards |
| `#0b0a0d` (inline) | | Text on bright accent labels and chips |

**Where fixed `paper`/`haze` text is used:** course cards, Trusted Excellence and How I Help posters, the gold Top Moments cards, stage slider captions, the front of the Who I Work With cards, the Case Studies story panel and the FAQ "Still deciding?" card. These keep their dark backgrounds in light mode.

**Aliases kept for older code:** `blaze` = crimson, `coal` / `coal-2` / `coal-3` and `ash` (fixed dark values, not used in components).

**Legacy tokens from the earlier WebVeda theme:** `primary` `#071a34` (navy), `primary-foreground` `#ffffff` and `accent` `#4169e1` (royal blue). Only `components/ui/button.tsx` uses them, and that button isn't used on any page. Replace them with crimson or ink before using it, or remove them.

### 1.3 Light and dark mode

- **Default:** dark. The site only turns light when someone picks it.
- **Toggle:** a sun/moon button in the header (desktop next to the language switch, mobile next to the menu button). It sets `data-mode="light"` on `<html>` and saves `sagar-theme` in `localStorage`.
- **No flash:** an inline script in `<head>` (`themeInitScript` in `lib/theme.ts`) applies a saved light choice before the first paint.
- **Header:** in light mode the header uses its light style (white frost, dark text, black logo) at all times.
- **Tailwind variant:** `light:` targets light mode (`@custom-variant light` in `globals.css`), for example `light:bg-white`.

**Rule for new components:**
- Text on the page uses `bone` / `mist` / `smoke`; borders and overlays use `veil`. Never `white/…` for page borders, because it disappears in light mode.
- Text on an image or dark card uses `paper` / `haze`.
- Avoid `light:` on a class that contains square brackets, such as `light:max-lg:has-[:checked]:bg-white`. Tailwind's scanner also picks up the inner class (`max-lg:has-[:checked]:bg-white`) and applies it in dark mode too. Use a plain CSS rule in `globals.css` instead, as the mobile menu panel does.

### 1.4 Text selection and focus
- **Selection:** crimson background with white text (inside `.series-root`).
- **Keyboard focus:** a 2px `crimson-2` outline, 3px offset, 6px radius.

### 1.5 Section palettes (homepage cards and posters, `components/home/sections/data.ts`)

| Name | from | via | to | accent |
|---|---|---|---|---|
| crimson | `#24060b` | `#6e0d1d` | `#09070a` | `#ff3d5a` |
| gold | `#1a1305` | `#5e4512` | `#0a0806` | `#d9b46a` |
| rose | `#1f0611` | `#651a3c` | `#0a0508` | `#ff6f91` |
| silver | `#101014` | `#34343c` | `#07070a` | `#d6d3cc` |
| ember | `#1f0b04` | `#6e2a0e` | `#0a0605` | `#ff7a45` |

Each palette is a dark 3-stop gradient (from → via → to) plus one accent for text and icons on top of it. They stay dark in light mode.

### 1.6 Header colours

| Part | Dark mode | Light mode |
|---|---|---|
| Bar at top of page | Transparent | `rgb(255 255 255 / 0.9)` |
| Bar after ~100px scroll | `rgb(7 7 10 / 0.72)` + `blur(12px)` + shadow `0 8px 30px rgb(0 0 0 / 0.35)` | `rgb(255 255 255 / 0.9)`, shadow `rgb(0 0 0 / 0.06)` |
| Nav text | `white/80` → hover `white` on `white/10` | `slate-700` → hover `slate-900` on `slate-900/5` |
| Logo | `public/logo-white.png` | `public/logo-black.png` |
| Dropdown panel | `ink-2` (`#0e0e13`), border `veil/10`, shadow `black/40` | `#ffffff`, border `veil/10`, shadow `black/10` |
| Dropdown column heading | `smoke` | `smoke` |
| Dropdown item name / description | `bone` / `mist` | `bone` / `mist` |
| Dropdown item hover | `veil` 6% background | `veil` 6% background |
| Mobile menu panel (open) | `#0e0e13`, `bone` text, `veil/10` dividers | `#ffffff` (CSS rule in `globals.css`) |
| Language switch / theme toggle | border `white/15`, background `white/[0.04]`, white text | border `slate-300`, `slate-700` text |
| Language switch (active segment) | `#e5132b`, white text | same |

A section marked `data-nav-light` also switches the header to its light style in dark mode (none on the home page today).

### 1.7 Menu icons

Header menu icons sit in flat round badges (no shadow) with a white icon, coloured from the How I Help card palettes. The colour rotates down each column and shifts one step per column, so no two neighbours match (`.sb-icon-*` in `app/globals.css`). Same colours in both modes. On hover the badge grows to 108%.

| Tone | Gradient (135°) |
|---|---|
| crimson | `#ff3d5a` → `#b30f22` |
| gold | `#e2c07a` → `#9a7428` |
| ember | `#ff8a55` → `#c2410c` |
| rose | `#ff7b9c` → `#be1d5a` |

Sizes: 36px badge in the desktop dropdown, 32px in the mobile menu; icon 18px / 16px, stroke 2.

### 1.8 "Access Courses" button (`.sb-slide-btn`)
- **Fill:** a sliding gradient that moves left to right on a 3s loop (1.2s on hover):
  `#b30f22 0% → #e5132b 15% → #ff3d5a 25% → #e5132b 35% → #b30f22 50%`, then the same again to 100%.
- **Fallback colour:** `#e5132b`.
- **Reduced motion:** turns off.

The gradient repeats exactly at 50%, so the loop is seamless. Keep that symmetry if you change the colours.

### 1.9 Footer colours (DealPlexus layout)

| Part | Dark mode | Light mode (`light:` overrides) |
|---|---|---|
| Background | `#000000`, top border `white/10` | `#fafafa`, top border `black/10` |
| Logo | `logo-white.png` | `logo-black.png` |
| Headings ("Courses", "Connect"…) | `#ffffff` | `#0a0a0a` |
| Body text and links | `#a3a3a3` → hover `#ffffff` | `#525252` → hover `#0a0a0a` |
| Contact icons | `#e5132b` | same |
| Disclaimer box | border `rgba(229, 19, 43, 0.25)`, background `rgba(229, 19, 43, 0.06)`, text `#a3a3a3` | same box, text `#525252` |
| Dotted divider | `rgb(250 250 250 / 0.45)`, 1px dots every 6px | `rgb(10 10 10 / 0.3)` |
| Stat pill | `#171717` background, ring `white/10`, white text, pulse dot `emerald-500` | white background, ring `black/10`, `#171717` text |

---

## 2. Fonts

### 2.1 Font families

| Tailwind class | Font | Weights loaded | Loaded in | Used for |
|---|---|---|---|---|
| `font-sans` (default body) | **Manrope** | variable | `app/layout.tsx` | Default site text outside the homepage design |
| `font-heading` | **Inter** | 400, 500, 700 | `app/layout.tsx` | **Header and footer** (all text) |
| `font-display` | **Bebas Neue** | 400 | `SeriesRoot.tsx` | Homepage headlines, section titles, big numbers. All caps by design |
| (inside `.series-root`) | **Inter** | 300–800 | `SeriesRoot.tsx` | Homepage body text (`--font-series-sans`) |
| `font-serif` (inside `.series-root`) | **Instrument Serif** | 400, normal and italic | `SeriesRoot.tsx` | Quotes and editorial accents on the homepage |
| `font-poster` | Anton | 400 | `app/layout.tsx` | **Not used anywhere.** Loaded on every page; remove to save a download |
| `font-brush` | Kaushan Script | 400 | `app/layout.tsx` | **Not used anywhere.** Loaded on every page; remove to save a download |

**Notes:**
- All fonts load through `next/font/google` (self-hosted, no layout shift) with Latin subsets only.
- **Marathi:** none of these fonts include Devanagari, so Marathi text falls back to the device's system font. When Marathi pages are built, add `Noto Sans Devanagari` or `Mukta` with `subsets: ["devanagari"]`.
- **Inter is loaded twice:** in the root layout (`--font-inter`, 3 weights) and in `SeriesRoot` (`--font-series-sans`, 6 weights). They could be merged into one.

### 2.2 Header type scale (Inter, weight 400, sentence case, no bold)

| Element | Size |
|---|---|
| Top menu items (Courses, Programs…) | 15px (`text-[0.9375rem]`) |
| Dropdown column heading | 12px (`text-xs`) |
| Dropdown item name | 14px (`text-sm`) |
| Dropdown item description | 12px (`text-xs`) |
| Access Courses button | 15px |
| EN / मराठी switch | 12px |
| Theme toggle | 36px round button (32px on mobile), 16px sun/moon icon |
| Mobile menu group (summary) | 18px (`text-lg`) |
| Mobile column heading | 12px |
| Mobile link | 16px (`text-base`) |
| Mobile buttons | 16px |

### 2.3 Footer type scale (Inter, weight 400)

| Element | Size |
|---|---|
| Column headings, "Connect" | 18px (`text-lg`) |
| Links, pitch, contact lines, bottom bar, stat pill | 16px (`text-base`) |
| Disclaimer | 14px (`text-sm`), line height 28px |

### 2.4 Homepage type scale

The body scale follows `Problem.tsx`: 16px copy, 18px card titles, intros up to `max-w-3xl`.

| Element | Font | Size | Line height / spacing |
|---|---|---|---|
| Hero name (H1 "SAGAR") | Bebas Neue | `clamp(4rem, 12vw, 11rem)` | leading 0.82, tracking 0.02em |
| Section title (H2) | Bebas Neue | `clamp(2.4rem, 6vw, 5rem)` | leading 0.9, `tracking-wide` |
| Other large display text | Bebas Neue | `clamp(1.5rem…4.6rem, …vw, …)` per section | |
| Stat numbers (5000+, 100+…) | Bebas Neue | `text-4xl` → `sm:text-5xl` | `tracking-wide` |
| Section kicker | Inter | 11px, semibold, uppercase | tracking 0.32em, `crimson-2`, with a 32px line before it |
| Section intro (beside the title) | Inter | 16px (`text-base`) | `leading-relaxed`, up to `max-w-3xl`, `mist` |
| Body text and descriptions | Inter | 16px (`text-base`) | `leading-relaxed` |
| Card titles, FAQ questions | Inter | 18px (`text-lg`), semibold | `leading-snug` |
| Small card text (How I Help posters, Excellence sub, meta lines) | Inter | 14px (`text-sm`) | |
| Small labels and meta | Inter | 9–11px, uppercase | tracking 0.2–0.34em |
| Quotes | Instrument Serif | `text-xl` and up, italic | |

---

## 3. Layout and spacing

| Item | Value |
|---|---|
| Side gutter (`.gutter`) | `clamp(16px, 4vw, 56px)` left and right |
| Footer content width | `max-w-7xl` (1280px), `px-6` |
| Header height | mobile 56px floating pill (`h-14`, 16px from top), desktop 80px (`lg:h-20`) |
| Header inner width | `max-w-[95%]`, outer padding `px-4` / `lg:px-14` |
| Dropdown panel position | fixed, `top: 5.25rem` (84px), full width |
| Breakpoints | Tailwind defaults: `sm` 640, `md` 768, **`lg` 1024** (desktop layout and header switch), `xl` 1280 |
| Desktop-only motion | `useDesktopLayout()` = `(min-width: 1024px)` |
| Section wrapper (`Scene`) | `py-8` / `sm:py-16`; some sections trim bottom padding with `!pb-0` |

**Home page section order:** hero → Trusted Excellence → About → The real problem → Expertise → How I Help → Top Moments and on-stage slider → Our Courses → Who I Work With → Reviews → Case Studies → Common Questions → final call to action → footer.

---

## 4. Shape, depth and texture

| Item | Value |
|---|---|
| Buttons, pills, chips, menu icon badges | `rounded-full` |
| Cards | `rounded-2xl` (16px) |
| Panels, boxes, footer disclaimer | `rounded-xl` (12px) |
| Small tiles | `rounded-lg` / `rounded-md` |
| Glass surface (`.glass`) | `veil` 8% → 3% gradient, 1px `veil` 10% border, `blur(14px) saturate(1.4)`; in light mode a white card with a soft shadow |
| Film grain (`.grain`) | fixed SVG noise, opacity 0.055, z-index 90, animated |
| Outline text (`.text-outline`) | transparent fill, 2px stroke of `bone` at 28% (follows the mode) |
| Shimmer text (`.shimmer-text`) | `bone` → `#ff8a9a` → `bone` sweep |
| Light streak (`.light-streak`) | 1px line, gradient through `rgba(255, 90, 110, 0.9)` |
| Hero glow (light mode) | crimson radial at 10%, ring shadow at 8%, photo shadow `0 24px 40px rgba(0,0,0,0.12)`; dark mode keeps the full glow |

**Z-index order:** grain 90 (click-through) > header 70 > dropdown panel 50.

---

## 5. Motion

**Standard easing:** `[0.22, 1, 0.36, 1]` (`EASE` in `components/home/fx.tsx`), also `cubic-bezier(0.22, 1, 0.36, 1)` in CSS.

| Animation | Duration | Where |
|---|---|---|
| `sb-slide` (button gradient) | 3s linear loop; 1.2s on hover | Access Courses button |
| `sb-header-frost` | Tied to the first 100px of scroll | Header |
| Section fade-in (`Scene`) | opacity 0.4 → 1 and scale 0.97 → 1 as the section reaches 75% of the screen | **Desktop only**; off on mobile and with reduced motion |
| `series-grain` | 1.2s, 6 steps, loop | Film grain |
| `series-streak` | 7s loop | Light streaks |
| `series-shimmer` | 6s linear loop | `.shimmer-text` |
| Courses track | Moves sideways with page scroll on desktop; arrows and mouse drag scroll the page to match | Our Courses |
| Sliders (`DragRail`) | Swipe, mouse drag (snaps to the nearest slide on release) and arrows; progress bar | On-stage photos, mobile Courses |
| Case Studies autoplay | 8s per story, pauses on hover or focus | Case Studies |
| Menu icon hover | scale 1.08, 0.2s | Header dropdowns |
| `fade-up` | 0.7s | `animate-fade-up` |
| `float` | 6s loop | `animate-float` |
| `marquee` / `framework-marquee` | 30s linear loop | Scrolling rows |
| `flow-gradient` | 3s loop | `animate-flow-gradient` (available) |
| Dropdown open / close | 300ms, `cubic-bezier(0.4, 0, 0.2, 1)` | Mega-menu |

**Rules:**
- Every looping or decorative animation turns off under `prefers-reduced-motion: reduce`.
- On mobile (below 1024px), don't fade text on scroll and don't put large glows or shadows behind text. The client reviews mobile first.
- A drag must never count as a click: use `useMouseDrag` from `Rail.tsx` for any draggable row.

---

## 6. Components

| Component | Style |
|---|---|
| **Access Courses** | Pill, `h-9`, `px-5`, Inter 15px, white text, `.sb-slide-btn` gradient, lifts 2px on hover, ArrowRightCircle icon |
| **Theme toggle** | 36px round button, sun icon in dark mode, moon icon in light mode; same border and colours as the language switch |
| **Apply for Mentorship** (mobile menu) | Pill, 1px `#e5132b` border, `#e5132b` text, `#e5132b/5` hover |
| **Language switch** | Pill group, 1px border (`white/15` on dark, `slate-300` on light), active segment `#e5132b` |
| **Mega-menu item** | 36px round colour badge with a white icon + name (14px) + one-line description (12px); row highlight on hover |
| **Course card** | Full-bleed photo (`/images/course-*.webp`, 1800px square), dark gradient, `paper` text, price + struck-through MRP + badge; links straight to the course page |
| **Slider controls** | 44–48px round arrow buttons with a `veil` 25% border, thin progress bar (crimson for Courses, gold `#d9b46a` for the on-stage slider) |
| **FAQ item** | Rounded card per question with a big number; the open card gets a crimson left bar and a filled crimson `+` button. Answers stay in the HTML when closed |
| **Legal page** (`LegalDocument`) | Cloned from hostcloud.in's legal layout. Crimson chip with shield icon, Bebas title `clamp(2.8rem,7vw,5rem)`, "Last updated" in `smoke`, intro in `mist`; numbered sections (Inter 20–24px semibold, `bone`) with 16px `mist` body, crimson bullets and numbers, tables with `veil` borders; sticky "On this page" list on the right (desktop) or a collapsible list (mobile); closing buttons and "Other policies" links. Content lives in `lib/legal/*.ts`, generated from the drafts in `content/pages/` |
| **shadcn `Button`** (`components/ui/button.tsx`) | Variants `default` (crimson), `secondary`, `outline`, `ghost`, `link`; sizes `sm` / `default` / `lg` / `icon`. Not used on any page yet |

---

## 7. Images

- **Format:** WebP in `public/images/`, served by `next/image` at quality 90 (`images.qualities: [75, 90]` in `next.config.ts`).
- **Sharpness rule:** a source must be at least 2× its displayed size (retina). Course photos are 1800×1800; About is 1100×1100.
- **Hero portrait:** `sagar-blazer.webp`, a transparent cut-out (1134×1387).
- **Logos:** `public/logo-white.png` on dark backgrounds, `public/logo-black.png` on light ones. The favicon set is `app/favicon.ico`, `app/icon.png` and `app/apple-icon.png` (the signature logo).

---

## 8. Copy and content rules that affect design

- **No em dashes (—)** anywhere in the site copy. Use commas or full stops.
- **Header and footer:** sentence case, no forced capitals, no bold.
- **Bebas Neue is capitals-only.** Use it only where all-caps is intended (homepage display text).
- **Marathi titles** show in English (transliterated) in English mode, and in Devanagari only through the Marathi dictionary in `app/i18n.tsx` (for example "Eka Dishecha Shodh").
