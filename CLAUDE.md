## Project Configuration

- **Language**: TypeScript
- **Package Manager**: yarn
- **Add-ons**: none

---

# Runway

Runway is a landing page website for musicians, primarily built for a cellist.

## Concept

A polished, professional web presence for Ting-Chen Chen — a cellist and interdisciplinary artist. The site should feel elegant and personal, appropriate for a classical/contemporary musician.

## Design Workflow

- **Use the `impeccable` skill for any UI design work** — new pages, components, layout or styling changes, redesigns, polish, and design audits. Invoke it before writing or restyling UI code, and follow its guidance alongside the design philosophy below.

## Design Philosophy

- **Mobile-first**: The primary render target is the phone. All layouts, typography, and interactions should look great on mobile before being adapted for larger screens.
- **Browser-friendly**: The desktop experience should still be beautiful and intentional — not just a stretched mobile layout.

## Internationalization

- A toggle in the top-left switches the entire site between **English** and **Mandarin**.
- All user-facing text lives in `src/lib/i18n.ts` as a derived Svelte store — including alt text, ARIA labels, page titles/descriptions (`t.meta`), and error-page copy.
- The language is restored client-side by `initLang()` (called from `+layout.svelte` on mount): a saved choice in `localStorage` wins, otherwise any `zh-*` browser locale selects Mandarin. Only explicit toggles are saved. Prerendered HTML is English.
- Mandarin name: 陳婷辰

## Layout & Navigation

- Fixed header with **language toggle on the left** and **hamburger menu on the right** (drawn SVG that morphs into an X). Buttons are 44px tall with a translucent `--glass` fill and backdrop blur so they stay readable over photos.
- The hamburger opens a full-screen overlay with links to Home, About Me, Educator, and Contact Me, plus a **Share** button (native share sheet; falls back to copying the link, with a "Link copied" confirmation). QR Code is intentionally *not* in the menu. The current page is underlined (`aria-current`). Opening moves focus to the first link, makes the page `inert`, and locks scroll; Escape, a backdrop click, or navigating closes it.
- A fun hand-drawn "click me" / 「點我」 doodle (Caveat font + SVG wobbly arrow) points at the menu button. Dismissal is remembered in `localStorage`, and it only renders after mount so returning visitors never see it flash.

## Pages

### Main Page (`/`)

- **Layout (mobile)**: photo on top (height capped so the name peeks above the fold), then the intro, then the teaching section.
- **Layout (desktop)**: photo fills the left half (sticky, with margin/border-radius). The right column scrolls: the intro fills the first screen, centred against the photo, then the teaching section.
- **Intro**: name (display face, large), "Cellist", bio paragraph, then actions: **Cello lessons** (`.btn-primary`, filled, links to `/educator`) as the main action, with About Me and Contact Me as outline `.btn`s.
- **Teaching section** (text only until a real photo is chosen): the Educator headline in display italic, the tagline + lessons intro, and an "Explore lessons →" link. It reuses `t.edu` copy, so there's no separate home copy to keep in sync.
- **Planned (needs content)**: a Listen section (a performance video/recording), upcoming performances, and a personal quote.

### About Me (`/about`)

Placeholder — content TBD.

### Educator (`/educator`)

Teaching page. Single scrolling column (max 640px mobile / 860px desktop). Sections in order:

1. **No banner image for now.** The page opens on the Teaching Philosophy headline. A stock photo (someone else) and a cello crop from the portrait were both tried and removed. The user is collecting real photos to choose from. Never use photos of students without their (or their parents') consent.
2. **Teaching Philosophy** — eyebrow, headline ("Music, woven into the fabric of life."), tagline.
3. **Core Values** — four cards (2×2 grid on desktop). Each card shows a number, title, and the *short* blurb; tapping expands it in place to reveal the *long* paragraph. One card open at a time. Cards are `<button>`s with `aria-expanded`.
4. **Lessons** — intro line ("I teach beginners, advanced students, and adults." — the brief's "Who I Teach" list, folded into a sentence), then two columns on desktop: Private Cello Lessons (all levels) and Cello Ensembles, each with a bullet list.
5. **CTA** — links to `/contact`. A trial-lesson / scheduling sign-up is a possible future addition.

Sections from the original brief with no copy yet are intentionally not rendered: Teaching Approach, Musical Exploration, Audition & Performance Preparation, Student Experience, FAQ.

All copy lives under `t.edu` in `src/lib/i18n.ts`.

### Error page (`+error.svelte`)

Localized 404 / generic error with a link home. Served by GitHub Pages via the `404.html` fallback.

### QR Code (`/qr`)

A digital business card for in-person use: Ting-Chen opens `/qr` on her phone (or prints it) so people she meets can scan to the site. Not linked from the menu, `noindex`, and left out of the sitemap. Shows name, tagline, the QR code, and the URL, with a **Print** button; `@media print` prints just the card on white. Regenerate the code with `yarn generate:qr` (`scripts/generate-qr.mjs`, drawn in `--accent`).

### Contact Me (`/contact`)

- **Layout (mobile)**: heading, a short personal intro + "I'll write back by email" line, the form, then "Or write to me directly" (email, Instagram) as a quiet alternative below a short rule.
- **Layout (desktop, ≥960px)**: two columns, no card. Left holds the intro and the direct channels; the form fills the right.
- Direct channels:
  - Instagram: [@tingzhen0518](https://instagram.com/tingzhen0518)
  - Email: tingcellostudio@gmail.com
- Formspree form (`mdarjleg`): name (marked optional), email, a required **topic** (Cello lessons / Performance or collaboration / Something else) as full-width radio rows, and message. Choosing **lessons** reveals optional student (child/teen/adult), level, and format (in person/remote) pill groups. Submitted values are English regardless of UI language; `_subject` is set to `Website inquiry: <topic>`.
- Send is the filled `.btn-primary` (full-width on phones). Svelte owns the button's label/disabled state (the Formspree `enable`/`disable` hooks are no-ops). On success the form resets and is replaced by a "Thank you" panel (drawn flourish, focus moves to it) with a "Send another message" link back.
- `/contact?topic=lessons` preselects lessons (the Educator CTA links there).
- No promised reply time in the copy. Calendar booking was considered and deferred: email first until trial-lesson slots, pricing, and location are settled.

## Tech Stack

- **Framework**: SvelteKit
- **Rendering**: Static site generation (SSG) — `export const prerender = true` in `src/routes/+layout.ts`; every route builds to its own HTML file
- **Language**: TypeScript
- **Package manager**: Yarn
- **Styling**: Plain CSS with CSS custom properties
- **Fonts**: `--font-body` is Georgia; `--font-display` is Cormorant Garamond (Google Fonts, 500/600 + 500 italic) for names, all `h1`s (global rule in `app.css`), and display headings. Noto Serif TC is the CJK fallback in both stacks, so Mandarin renders in a matching serif. Caveat is for the doodle text.
- **Footer**: `src/lib/Footer.svelte`, rendered from `+layout.svelte` on every page except `/contact` (which shows the same channels itself): Instagram and email only (no name, no copyright line). Hidden in print.
- **Shared styles**: `.btn` pill button (`.btn-primary` for the filled main action) and `--text` / `--text-soft` colors live in `src/app.css`
- **SEO**: every page renders `<Seo title description />` (`src/lib/Seo.svelte`) for `<title>`, description, canonical, and Open Graph / Twitter tags. The share image is `static/og-image.jpg` (1200×630, cropped from the portrait).
- **Sitemap & structured data**: `src/routes/sitemap.xml/+server.ts` prerenders `/sitemap.xml` (listed in `static/robots.txt`). `src/lib/schema.ts` holds schema.org JSON-LD (a `Person` for Ting-Chen, a `Service` for lessons), rendered in `<svelte:head>` on the home and Educator pages. Only add facts the site already states.
- **Images**: the home portrait is served as WebP (`portrait-800.webp`, `portrait-1600.webp`) via `<picture>` with a 1600px `portrait.jpg` fallback. Always give images `width`/`height`. Don't commit multi-MB originals to `static/`.
- **Favicon**: hand-drawn cello SVG at `src/lib/assets/favicon.svg`; `static/apple-touch-icon.png` is rendered from it.
- **`<html lang>`** is synced to the language toggle (`en` / `zh-Hant`) from `+layout.svelte`

## Color Palette — Air Force Blue

| Variable    | Hex       | Usage                        |
|-------------|-----------|------------------------------|
| `--color-1` | `#5d8aa8` | Darkest — accents, borders   |
| `--color-2` | `#7da1b9` | Borders, bullets, chevrons   |
| `--color-3` | `#9eb9cb` | Button borders, header btns  |
| `--color-4` | `#bed0dc` | Hover fills, dividers        |
| `--color-5` | `#dfe8ee` | Background                   |

The palette blues are too light for text (`--color-1` is 2.99:1 on the background). **Use these for text instead** (both pass WCAG AA on `--color-5` and white):

| Variable        | Hex       | Usage                                   |
|-----------------|-----------|-----------------------------------------|
| `--accent`      | `#2f5a78` | Headings, links, buttons                |
| `--accent-soft` | `#3d6a88` | Subtitles, labels, eyebrows, meta text  |

Other tokens in `src/app.css`: `--text`, `--text-soft`, `--surface`, `--placeholder`, `--glass`, `--error`, `--shadow`. A global `:focus-visible` ring and themed `::selection` live there too.

## Hosting

- **Platform**: GitHub Pages (free)
- **Domain**: tingcellostudio.org (purchased on Porkbun)
- **CI/CD**: GitHub Actions — auto-deploys on every push to main
- **DNS**: Porkbun nameservers pointed to GitHub Pages

## Notes

- The site must support English and Mandarin throughout.
- Additional pages beyond About and Contact are TBD.
