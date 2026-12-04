## Project Configuration

- **Language**: TypeScript
- **Package Manager**: yarn
- **Add-ons**: none

---

# Runway

Runway is a landing page website for musicians, primarily built for a cellist.

## Concept

A polished, professional web presence for Ting-Chen Chen — a cellist and interdisciplinary artist. The site should feel elegant and personal, appropriate for a classical/contemporary musician.

## Project Docs

- **`PRODUCT.md`**: who the site is for (parents first, then adult learners), what success means (lesson inquiries), confirmed facts about Ting-Chen (Berklee master's, Boston performing and teaching, now in Taiwan), and what must never be invented. Written with `/impeccable init`. Read it before copy or design work, and update it when a fact is confirmed.
- **`DESIGN.md`**: the visual system (tokens in its frontmatter, then colours, type roles, layout, shapes, components, and do's and don'ts), recorded from the code with `/impeccable document`. North Star: "The Quiet Practice Room". When the design changes, update it (re-run `/impeccable document`, which also refreshes `.impeccable/design.json`).
- **`TODO.md`**: the living list of content still needed from Ting-Chen and work waiting on it. Ting-Chen works on this repo with Claude too, so **whenever an item is answered or built in a conversation, tick it, record the answer (facts in `PRODUCT.md`, copy in `src/lib/i18n.ts`), and move it to Done with the date. Add new gaps as they turn up.** Missing facts stay off the site and go on this list.

## Design Workflow

- **Load the `impeccable` skill immediately** — as the very first step of any UI or design conversation (new pages, components, layout or styling changes, redesigns, polish, critiques, audits, even "what do you recommend?"). Invoke it before reading code, proposing directions, or writing UI, and follow its guidance alongside the design philosophy below.
- **If `impeccable` isn't installed** (the skill isn't in your available skills list), stop and help the user install it before doing design work. It's a Claude Code plugin; have them run these in the prompt:
  1. `/plugin marketplace add pbakaus/impeccable`
  2. `/plugin install impeccable@impeccable`
  3. Restart Claude Code so the skill loads, then confirm it appears as `impeccable:impeccable`.

## Local Preview

- Keep the dev server running whenever UI work is happening, so every change can be checked straight away (including from a phone) without being asked for it.
- `yarn dev` is already set up for this in `vite.config.ts`: it listens on all interfaces at a fixed port, **5173** (`strictPort`, so it fails rather than drifting to another port). `yarn preview` uses **4173** for testing the production build.
- Start it in the background at the beginning of any UI task if it isn't already up (check the port first: if 5173 is taken by an earlier dev server for this project, reuse it). After a change, give the LAN address (`http://<machine-ip>:5173/<route>`, the "Network" line Vite prints) along with the routes worth looking at.

## Design Philosophy

- **Mobile-first**: The primary render target is the phone. All layouts, typography, and interactions should look great on mobile before being adapted for larger screens.
- **Browser-friendly**: The desktop experience should still be beautiful and intentional — not just a stretched mobile layout.

## Internationalization

- A toggle in the top-left switches the entire site between **English** and **Mandarin**.
- All user-facing text lives in `src/lib/i18n.ts` as a derived Svelte store — including alt text, ARIA labels, page titles/descriptions (`t.meta`), and error-page copy.
- The language is restored client-side by `initLang()` (called from `+layout.svelte` on mount): a saved choice in `localStorage` wins, otherwise the browser's *first* `zh-*` or `en-*` preference decides (an English-first browser that also lists Mandarin stays English); a browser that lists neither gets Mandarin. Only explicit toggles are saved.
- **Mandarin is the default** (decided 2026-12-04, since Ting-Chen is in Taiwan and parents there are the main audience): the store starts as `zh`, `app.html` is `<html lang="zh-Hant">`, so prerendered HTML, search snippets, and link previews (LINE, Facebook) are Mandarin. `Seo.svelte` sets `og:locale` (`zh_TW` / `en_US`) to match. English-first visitors see a brief flash of Mandarin before hydration switches them. Separate `/zh/` + `/en/` URLs with `hreflang` are the upgrade path if bilingual search ever matters.
- The toggle is named by its visible text in its own language (`中文` / `English`, with a matching `lang`), with no `aria-label`, so voice-control users can say what they see.
- Mandarin name: 陳婷辰

## Layout & Navigation

- Fixed header with **language toggle on the left** and **hamburger menu on the right** (drawn SVG that morphs into an X). Buttons are 44px tall with a translucent `--glass` fill and backdrop blur so they stay readable over photos. The header has no background of its own: the buttons float over the page (a full-width glass strip on scroll was tried and dropped because it ate too much of a phone screen). The empty band between the buttons passes taps through to the page.
- The hamburger opens a full-screen overlay with links to Home, About Me, Educator, and Contact Me, plus a **Share** button (native share sheet; falls back to copying the link, with a "Link copied" confirmation). QR Code is intentionally *not* in the menu. The current page is underlined (`aria-current`). Opening moves focus to the first link, makes the page `inert`, and locks scroll; Escape, a backdrop click, or navigating closes it.
- A fun hand-drawn "click me" / 「點我」 doodle (Caveat font + SVG wobbly arrow) points at the menu button. Dismissal is remembered in `localStorage`, and it only renders after mount so returning visitors never see it flash. It shows only at the top of the page (hidden once scrolled) and never on `/qr` or error pages.
- **Divider motif**: `.strings` (global, `src/app.css`) is four fine lines of decreasing weight, like the cello's C-G-D-A strings. Use it wherever a section turn needs a short rule; don't reintroduce the plain 3rem rule.
- **No eyebrows or section numbers**: the impeccable craft floor bans small tracked labels above headings and decorative 01/02 numbering. Headings carry themselves.

## Pages

### Main Page (`/`)

- **Layout (mobile)**: photo on top (height capped so the name peeks above the fold), then name, "Cellist", and the actions, so **Cello lessons is visible on the first screen** of a ~844px phone. The bio paragraph follows below a hairline, then the teaching section, then the footer.
- **Layout (desktop)**: photo fills the left half (sticky, with margin/border-radius). The right column scrolls: the intro fills the first screen, centred against the photo, then the teaching section, then the footer (inside the right column, never spanning the photo).
- **Intro**: name (display face, large), "Cellist", actions, bio. DOM order is name → title → actions → bio (the phone order); on desktop CSS `order` shows the bio before the actions. Actions: **Cello lessons** (`.btn-primary`, filled, links to `/educator`) as the main action, with About Me and Contact Me as outline `.btn`s.
- **Teaching section** (text only until a real photo is chosen): a `.strings` divider, the Educator headline in display italic, the tagline + lessons intro, and an "Explore lessons →" link. It reuses `t.edu` copy, so there's no separate home copy to keep in sync.
- **Planned (needs content)**: a Listen section (a performance video/recording), upcoming performances, and a personal quote.

### About Me (`/about`)

Placeholder until the real bio arrives: h1, "More coming soon." / 「更多內容即將推出。」 (`t.aboutPlaceholder`), then the footer (sign-off + channels) so early visitors can still reach out, all centred on the screen. The site is live, so never ship filler text (e.g. Lorem ipsum) here.

### Educator (`/educator`)

Teaching page. Single scrolling column (max 640px mobile / 860px desktop). Sections in order:

1. **No banner image for now.** The page opens directly on the headline (no eyebrow label). A stock photo (someone else) and a cello crop from the portrait were both tried and removed. The user is collecting real photos to choose from. Never use photos of students without their (or their parents') consent.
2. **Teaching Philosophy** — headline ("Music, woven into the fabric of life."), strings divider, tagline, and an early "Ask about lessons →" link to `/contact?topic=lessons`.
3. **Core Values** — four cards (2×2 grid on desktop). Each card shows a title and the *short* blurb; tapping anywhere expands it in place to reveal the *long* paragraph. One card open at a time. Structure: `<article>` → `<h3><button aria-expanded aria-controls>` (the button's hit area is stretched over the card) → short `<p>` → long region, which is `visibility: hidden` while closed so screen readers don't hear it. The card's focus ring is drawn on the card via `:has()`.
4. **Lessons** — section headings (h2) are display italic like the home teaching headline; lesson titles (h3) are Cormorant 600. Bullets are the little musical notes ♪ ♫ ♩ ♬ (cycling, in `--accent-soft`). The client loves these: keep them, even though impeccable's craft floor normally discourages Unicode glyphs as icons. Intro line ("I teach beginners, advanced students, and adults." — the brief's "Who I Teach" list, folded into a sentence), then two columns on desktop: Private Cello Lessons (all levels) and Cello Ensembles, each with a bullet list.
5. **CTA** — "Ask about a trial lesson" (`.btn-primary`, filled) to `/contact?topic=lessons`. A trial-lesson / scheduling sign-up is a possible future addition. The footer follows *without* its sign-off, since the CTA already invites contact.

Sections from the original brief with no copy yet are intentionally not rendered: Teaching Approach, Musical Exploration, Audition & Performance Preparation, Student Experience, FAQ.

All copy lives under `t.edu` in `src/lib/i18n.ts`.

### Error page (`+error.svelte`)

Localized 404 / generic error with a link home. The status code is a display-italic numeral, lighter than the heading; strings divider; no footer. Served by GitHub Pages via the `404.html` fallback.

### QR Code (`/qr`)

A digital business card for in-person use: Ting-Chen opens `/qr` on her phone (or prints it) so people she meets can scan to the site. Not linked from the menu, `noindex`, and left out of the sitemap. No footer or doodle. Shows name (the page's h1, in the display face), tagline, the QR code, and the URL, with a **Print** button; `@media print` prints just the card on white. Regenerate the code with `yarn generate:qr` (`scripts/generate-qr.mjs`, drawn in `--accent`).

### Contact Me (`/contact`)

- **Layout (mobile)**: heading, a short personal intro + "I'll write back by email" line, the form, then "Or write to me directly" (email, Instagram) as a quiet alternative below a `.strings` divider. Field, topic-row, pill and radio borders use `--color-1` (3.7:1 on white) to meet WCAG 1.4.11.
- **Layout (desktop, ≥960px)**: two columns, no card. Left holds the intro and the direct channels; the form fills the right.
- Direct channels:
  - Instagram: [@tingzhen0518](https://instagram.com/tingzhen0518)
  - Email: tingcellostudio@gmail.com
- Formspree form (`mdarjleg`): name (marked optional), email, a required **topic** (Cello lessons / Performance or collaboration / Something else) as full-width radio rows, and message. Choosing **lessons** reveals optional student (child/teen/adult), level, and format (in person/remote/either) groups, each an even row of three equal segments (a long label wraps inside its segment rather than dropping the last option onto its own line). Submitted values are English regardless of UI language; `_subject` is set to `Website inquiry: <topic>`.
- Send is the filled `.btn-primary` (full-width on phones). Svelte owns the button's label/disabled state (the Formspree `enable`/`disable` hooks are no-ops). On success the form resets and is replaced by a "Thank you" panel (drawn flourish, focus moves to it) with a "Send another message" link back.
- `/contact?topic=lessons` preselects lessons (the Educator CTA links there).
- No promised reply time in the copy. Calendar booking was considered and deferred: email first until trial-lesson slots, pricing, and location are settled.

## Tech Stack

- **Framework**: SvelteKit
- **Rendering**: Static site generation (SSG) — `export const prerender = true` in `src/routes/+layout.ts`; every route builds to its own HTML file
- **Language**: TypeScript
- **Package manager**: Yarn
- **Styling**: Plain CSS with CSS custom properties
- **Fonts**: `--font-body` is Georgia; `--font-display` is Cormorant Garamond (Google Fonts, 500/600 + 500 italic) for names, all `h1`s (global rule in `app.css`), and every heading (no bold-Georgia headings). Wide uppercase tracking is for Latin only: add a `:lang(zh-Hant)` override with much lighter tracking. Noto Serif TC is the CJK fallback in both stacks, so Mandarin renders in a matching serif. Caveat is for the doodle text.
- **Footer**: `src/lib/Footer.svelte`, rendered **by each page** as the last child of its content column (not by the layout), so it aligns with the text above it. Used on Home (right column on desktop), Educator, and About; not on Contact (it shows the channels itself), `/qr`, or error pages. Contents: strings divider, a display-italic sign-off ("Let's make music together." / 「一起來玩音樂吧。」, `t.footerSignoff`, links to `/contact`; pass `signoff={false}` to omit), then email and Instagram in that order (matching Contact). No name or copyright line. Spacing above it is `--footer-gap` (default 4.5rem; set it on a parent that already spaces its children). It carries an explicit `role="contentinfo"` because inside `<main>` a `<footer>` loses the landmark. Hidden in print.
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
