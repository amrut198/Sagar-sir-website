# Theme: Sagar Babar website

The single reference for colours, fonts, sizes, spacing, effects and motion. Every value here is taken from the code. When you change a value in the code, update this file in the same commit.

**Look and feel:** dark, cinematic, "streaming series" style. The background is near-black (ink), text is warm off-white (bone), and the brand accent is crimson. Menus and dropdowns use clean white panels.

**Where the values live:**

| What | File |
|---|---|
| Colour tokens, font tokens, keyframes, header frost, button animation | [app/globals.css](app/globals.css) |
| Font loading (root) | [app/layout.tsx](app/layout.tsx) |
| Homepage design system (fonts, grain, glass, gutter, shimmer) | [components/home/series.css](components/home/series.css), [components/home/SeriesRoot.tsx](components/home/SeriesRoot.tsx) |
| Section colour palettes | [components/home/sections/data.ts](components/home/sections/data.ts) |
| Header, mega-menu, icon tones | [components/layout/Header.tsx](components/layout/Header.tsx), [lib/navigation.ts](lib/navigation.ts) |
| Footer | [components/layout/Footer.tsx](components/layout/Footer.tsx) |
| Shared motion easing | [components/home/fx.tsx](components/home/fx.tsx) |

---

## 1. Colours

### 1.1 Core palette (Tailwind tokens in `app/globals.css`)

| Token | Hex | Tailwind class examples | Used for |
|---|---|---|---|
| `ink` | `#07070a` | `bg-ink` | Page background (also `--background`) |
| `ink-2` | `#0e0e13` | `bg-ink-2` | Raised dark surfaces, cards |
| `ink-3` | `#16161d` | `bg-ink-3` | Higher dark surfaces, borders on dark |
| `bone` | `#f4f1ec` | `text-bone` | Main text on dark (also `--foreground`) |
| `mist` | `#a7a6ad` | `text-mist` | Secondary text on dark |
| `smoke` | `#6d6c75` | `text-smoke` | Muted labels, captions |
| `crimson` | `#e5132b` | `bg-crimson`, `text-crimson` | **Brand accent**: buttons, active states, selection |
| `crimson-2` | `#ff3d5a` | `text-crimson-2` | Bright accent: kickers, hover, focus ring |
| `blaze-deep` | `#b30f22` | `bg-blaze-deep` | Dark crimson: button hover, gradient ends |

**Aliases (same values, kept for older code):** `blaze` = crimson, `coal` / `coal-2` / `coal-3` = ink / ink-2 / ink-3, `ash` = mist.

**Legacy tokens from the earlier WebVeda theme:**
- `primary` `#071a34` (navy), `primary-foreground` `#ffffff` and `accent` `#4169e1` (royal blue).
- Only `components/ui/button.tsx` uses them (the `secondary` and `link` variants and the focus ring), and that button isn't used on any page yet.
- Replace them with crimson or ink before using that button, or remove them.

### 1.2 Text selection and focus
- **Selection:** crimson background with white text (inside `.series-root`).
- **Keyboard focus:** a 2px `crimson-2` outline, 3px offset, 6px radius.

### 1.3 Section palettes (homepage cards and posters, `components/home/sections/data.ts`)

| Name | from | via | to | accent |
|---|---|---|---|---|
| crimson | `#24060b` | `#6e0d1d` | `#09070a` | `#ff3d5a` |
| gold | `#1a1305` | `#5e4512` | `#0a0806` | `#d9b46a` |
| rose | `#1f0611` | `#651a3c` | `#0a0508` | `#ff6f91` |
| silver | `#101014` | `#34343c` | `#07070a` | `#d6d3cc` |
| ember | `#1f0b04` | `#6e2a0e` | `#0a0605` | `#ff7a45` |

Each palette is a dark 3-stop gradient (from → via → to) plus one accent for text and icons on top of it.

### 1.4 Header colours

| Part | Value |
|---|---|
| Bar at top of page | Transparent |
| Bar after ~100px scroll (dark frost) | `rgb(7 7 10 / 0.72)` + `blur(12px)` + shadow `0 8px 30px rgb(0 0 0 / 0.35)` |
| Bar over a `data-nav-light` section | `rgb(255 255 255 / 0.9)`, dark text, black logo |
| Nav text | `white/80` → hover `white` on `white/10` background |
| Dropdown panel | `#ffffff`, border `slate-200/70`, shadow `black/10` |
| Dropdown column heading | `slate-400` |
| Dropdown item name / description | `slate-900` / `slate-500` |
| Dropdown item hover | `slate-900 / 4%` background |
| Language switch (active) | `#e5132b` background, white text |
| Mobile menu panel (open) | `#ffffff`, `slate-900` text, `slate-200` dividers |

### 1.5 "Access Courses" button (`.sb-slide-btn`)
- **Fill:** a sliding gradient that moves left to right on a 3s loop (1.2s on hover):
  `#b30f22 0% → #e5132b 15% → #ff3d5a 25% → #e5132b 35% → #b30f22 50%`, then the same again to 100%.
- **Fallback colour:** `#e5132b`.
- **Reduced motion:** turns off.

The gradient repeats exactly at 50%, so the loop is seamless. Keep that symmetry if you change the colours.

### 1.6 Menu icons

Header menu icons sit in solid round badges with a white icon, coloured from the How I Help card palettes. The colour rotates down each column and shifts one step per column, so no two neighbours match (`.sb-icon-*` in `app/globals.css`). Same colours in dark and light mode. On hover the badge grows slightly.

| Tone | Gradient (135°) |
|---|---|
| crimson | `#ff3d5a` → `#b30f22` |
| gold | `#e2c07a` → `#9a7428` |
| ember | `#ff8a55` → `#c2410c` |
| rose | `#ff7b9c` → `#be1d5a` |

Sizes: 36px desktop dropdown, 32px mobile menu; icon 18px / 16px, stroke 2.

### 1.7 Footer colours (black, DealPlexus layout)

| Part | Value |
|---|---|
| Background | `#000000`, top border `white/10` |
| Headings ("Courses", "Connect"…) | `#ffffff` |
| Body text and links | `#a3a3a3` → hover `#ffffff` |
| Contact icons | `#e5132b` |
| Disclaimer box | border `rgba(229, 19, 43, 0.25)`, background `rgba(229, 19, 43, 0.06)`, text `#a3a3a3` |
| Dotted divider | `rgb(250 250 250 / 0.45)`, 1px dots every 6px |
| Stat pill | `#171717` background, ring `white/10`, pulse dot `emerald-500` |

---

### 1.8 Light and dark mode

Dark is the default. The header toggle (sun/moon) sets `data-mode="light"` on `<html>` and saves the choice in `localStorage` (`sagar-theme`); an inline script in `app/layout.tsx` applies it before first paint. Code: `lib/theme.ts`.

| Token | Dark | Light | Use |
|---|---|---|---|
| `ink` | `#07070a` | `#ffffff` | Page background |
| `ink-2` | `#0e0e13` | `#f7f7f8` | Cards on the page |
| `ink-3` | `#16161d` | `#efeff1` | Hover and raised cards |
| `bone` | `#f4f1ec` | `#16141a` | Main text |
| `mist` | `#a7a6ad` | `#57555e` | Secondary text |
| `smoke` | `#6d6c75` | `#8b8993` | Muted labels |
| `crimson-2` | `#ff3d5a` | `#d81e3a` | Accent text and highlights |
| `veil` | `#ffffff` | `#000000` | Borders and overlays on the page (`veil/10`, `veil/[0.05]`) |

**Fixed colours (never flip):** `paper` (`#f4f1ec`) and `haze` (`#a7a6ad`) for text on photos, posters and dark cards (course cards, Trusted Excellence, How I Help, Top Moments, the Case Studies panel, the FAQ "Still deciding?" card). Text on bright accent labels uses `#0b0a0d`. The footer is black in dark mode and `#fafafa` with dark text and the black logo in light mode (`light:` overrides in `Footer.tsx`).

**Rule for new components:** text on the page uses `bone`/`mist`/`smoke` and borders use `veil`; text on an image or dark card uses `paper`/`haze`. Don't use `white/…` for page borders, because it disappears in light mode.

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

| Element | Font | Size | Line height / spacing |
|---|---|---|---|
| Hero name (H1 "SAGAR") | Bebas Neue | `clamp(4rem, 12vw, 11rem)` | leading 0.82, tracking 0.02em |
| Section title (H2) | Bebas Neue | `clamp(2.4rem, 6vw, 5rem)` | leading 0.9, `tracking-wide` |
| Other large display text | Bebas Neue | `clamp(1.5rem…3.5rem, …vw, 2rem…8rem)` per section | |
| Stat numbers (5000+, 100+…) | Bebas Neue | `text-4xl` → `sm:text-5xl` | `tracking-wide` |
| Section kicker | Inter | 11px, semibold, uppercase | tracking 0.32em, `crimson-2`, with a 32px line before it |
| Small labels and meta | Inter | 9–11px, uppercase | tracking 0.2–0.34em |
| Body text | Inter | 15px or `text-sm` (14px), up to `sm:text-base` | |
| Quotes | Instrument Serif | `text-2xl` and up, italic | |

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

---

## 4. Shape, depth and texture

| Item | Value |
|---|---|
| Buttons, pills, chips | `rounded-full` |
| Cards | `rounded-2xl` (16px) |
| Panels, boxes, footer disclaimer | `rounded-xl` (12px) |
| Small tiles | `rounded-lg` / `rounded-md` |
| Glass surface (`.glass`) | white 8% → 3% gradient, 1px `white/10` border, `blur(14px) saturate(1.4)` |
| Film grain (`.grain`) | fixed SVG noise, opacity 0.055, z-index 90, animated |
| Outline text (`.text-outline`) | transparent fill, 2px stroke `rgba(244, 241, 236, 0.28)` |
| Light streak (`.light-streak`) | 1px line, gradient through `rgba(255, 90, 110, 0.9)` |

**Z-index order:** grain 90 (click-through) > header 70 > dropdown panel 50.

---

## 5. Motion

**Standard easing:** `[0.22, 1, 0.36, 1]` (`EASE` in `components/home/fx.tsx`), also `cubic-bezier(0.22, 1, 0.36, 1)` in CSS.

| Animation | Duration | Where |
|---|---|---|
| `sb-slide` (button gradient) | 3s linear loop; 1.2s on hover | Access Courses button |
| `sb-header-frost` | Tied to the first 100px of scroll | Header |
| `series-grain` | 1.2s, 6 steps, loop | Film grain |
| `series-streak` | 7s loop | Light streaks |
| `series-shimmer` | 6s linear loop | `.shimmer-text` |
| `fade-up` | 0.7s | `animate-fade-up` |
| `float` | 6s loop | `animate-float` |
| `marquee` / `framework-marquee` | 30s linear loop | Scrolling rows |
| `flow-gradient` | 3s loop | `animate-flow-gradient` (available) |
| Dropdown open / close | 300ms, `cubic-bezier(0.4, 0, 0.2, 1)` | Mega-menu |

**Rules:**
- Every looping or decorative animation turns off under `prefers-reduced-motion: reduce`.
- On mobile (below 1024px), don't fade text on scroll and don't put large glows or shadows behind text. The client reviews mobile first.

---

## 6. Components

| Component | Style |
|---|---|
| **Access Courses** | Pill, `h-9`, `px-5`, Inter 15px, white text, `.sb-slide-btn` gradient, lifts 2px on hover, ArrowRightCircle icon |
| **Apply for Mentorship** (mobile menu) | Pill, 1px `#e5132b` border, `#e5132b` text, `#e5132b/5` hover |
| **Language switch** | Pill group, 1px border (`white/15` on dark, `slate-300` on light), active segment `#e5132b` |
| **Mega-menu item** | 36px tinted icon tile + name (14px) + one-line description (12px) |
| **shadcn `Button`** (`components/ui/button.tsx`) | Variants `default` (crimson), `secondary`, `outline`, `ghost`, `link`; sizes `sm` / `default` / `lg` / `icon`. Not used on any page yet |

---

## 7. Copy and content rules that affect design

- **No em dashes (—)** anywhere in the site copy. Use commas or full stops.
- **Header and footer:** sentence case, no forced capitals, no bold.
- **Bebas Neue is capitals-only.** Use it only where all-caps is intended (homepage display text).
- **Logos:** `public/logo-white.png` on dark backgrounds, `public/logo-black.png` on light ones. The favicon set is `app/favicon.ico`, `app/icon.png` and `app/apple-icon.png` (the signature logo).
