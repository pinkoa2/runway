---
name: Ting-Chen Chen · Cellist
description: The calm, personal site of a cellist and cello teacher, in English and Traditional Chinese.
colors:
  air-force-blue: "#5d8aa8"
  misted-blue: "#7da1b9"
  harbor-haze: "#9eb9cb"
  pale-steel: "#bed0dc"
  morning-mist: "#dfe8ee"
  deep-harbor: "#2f5a78"
  soft-harbor: "#3d6a88"
  deepest-harbor: "#264c66"
  ink: "#1a2a35"
  soft-ink: "#2a3e4c"
  paper: "#ffffff"
  placeholder-slate: "#5f7584"
  rosewood-error: "#a33a37"
typography:
  display:
    fontFamily: "Cormorant Garamond, Noto Serif TC, Georgia, Songti TC, serif"
    fontSize: "clamp(2.75rem, 11vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Cormorant Garamond, Noto Serif TC, Georgia, Songti TC, serif"
    fontSize: "2.6rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  headline-italic:
    fontFamily: "Cormorant Garamond, Noto Serif TC, Georgia, Songti TC, serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.15
  title:
    fontFamily: "Cormorant Garamond, Noto Serif TC, Georgia, Songti TC, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Georgia, Times New Roman, Noto Serif TC, Songti TC, PMingLiU, serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Georgia, Times New Roman, Noto Serif TC, Songti TC, PMingLiU, serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
  role-caps:
    fontFamily: "Georgia, Times New Roman, Noto Serif TC, Songti TC, PMingLiU, serif"
    fontSize: "0.95rem"
    fontWeight: 400
    letterSpacing: "0.18em"
  hand:
    fontFamily: "Caveat, Noto Serif TC, cursive"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  focus: "4px"
  field: "10px"
  soft: "12px"
  card: "16px"
  pill: "999px"
spacing:
  gutter: "1.5rem"
  gutter-desktop: "3rem"
  section: "4rem"
  section-desktop: "5rem"
  measure: "34em"
components:
  button-primary:
    backgroundColor: "{colors.deep-harbor}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 2rem"
  button-primary-hover:
    backgroundColor: "{colors.deepest-harbor}"
    textColor: "{colors.paper}"
  button-outline:
    textColor: "{colors.deep-harbor}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 2rem"
  button-outline-hover:
    backgroundColor: "{colors.pale-steel}"
    textColor: "{colors.deep-harbor}"
  header-pill:
    textColor: "{colors.deep-harbor}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 1.2rem"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.75rem 0.9rem"
  choice-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.soft-ink}"
    rounded: "{rounded.soft}"
    height: "52px"
    padding: "0.6rem 1rem"
  choice-segment-selected:
    backgroundColor: "{colors.deep-harbor}"
    textColor: "{colors.paper}"
    rounded: "{rounded.soft}"
  value-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.soft-ink}"
    rounded: "{rounded.card}"
    padding: "1.5rem"
---

# Design System: Ting-Chen Chen · Cellist

## Overview

**Creative North Star: "The Quiet Practice Room"**

The site should feel like walking into her lesson room on a calm morning: cool, clear light; a few things chosen with care; and Ting-Chen herself, with her cello, at the centre. Nothing competes for attention. Warmth comes from her portrait (the rosewood of the cello against the cool blue), her first-person voice, and a handful of small, hand-made touches. It never comes from colour, ornament, or motion added for its own sake.

Density is low and the pace is unhurried. Pages are a single calm column on phones. On desktop they either keep that column at a generous measure or, on Home, pair it with a pinned portrait. Type does the structural work: a refined display serif for names and headings, a bookish text serif for reading. The palette is one family of misty blues on which deep harbour blue carries every word and action.

The personality lives in a few signatures that a generic site wouldn't have: the four-string divider, the little musical-note bullets, the hand-drawn "click me" doodle, and the drawn flourish on the thank-you panel. Use them sparingly; each is worth more for being rare.

**Key Characteristics:**
- Calm, warm, personal; never flashy or salesy.
- One blue family; deep harbour blue for all text and actions, pale blues only for fills and lines.
- Display serif (Cormorant Garamond) over a text serif (Georgia), with Noto Serif TC so Mandarin matches.
- Flat surfaces; thin lines and white paper instead of shadows.
- Mobile-first single column; the portrait is the hero.
- Bilingual by construction: everything must read naturally in English and Traditional Chinese.

## Colors

A single cool family of Air Force blues, misty at the light end and deep harbour blue at the dark end; the only warmth on screen comes from photography.

### Primary
- **Deep Harbor** (deep-harbor): the voice of the site. Headings, names, links, filled buttons, focus rings, selected choices. Passes AA on Morning Mist and on white.
- **Deepest Harbor** (deepest-harbor): hover state of the filled button only.
- **Soft Harbor** (soft-harbor): secondary text that still needs AA, such as subtitles, "Cellist", lesson levels, footer links, the status numeral on error pages.

### Neutral
- **Morning Mist** (morning-mist): the page background everywhere, and the base of the translucent glass used behind the header buttons and menu overlay.
- **Paper** (paper): the surface for cards, form fields and choice rows. A white sheet lying on the mist.
- **Ink** (ink) and **Soft Ink** (soft-ink): body and supporting copy.
- **Air Force Blue** (air-force-blue): the strongest line colour, used for form field, choice and radio borders (3.7:1 on white, meeting WCAG 1.4.11), hovered/open card borders, and note-head marks.
- **Misted Blue** (misted-blue) and **Harbor Haze** (harbor-haze): outline-button borders, header pill borders, card borders at rest, the heavier two strings of the divider, link underlines at rest.
- **Pale Steel** (pale-steel): hover fills, hairline dividers, the lighter text-selection fill.
- **Placeholder Slate** (placeholder-slate): input placeholders.
- **Rosewood Error** (rosewood-error): form errors only.

### Named Rules
**The Deep Voice Rule.** Text is only ever Deep Harbor, Soft Harbor, Ink or Soft Ink. The palette blues (Air Force Blue through Morning Mist) are too light for text, Air Force Blue included (2.99:1 on the background); they are for lines and fills.

**The Portrait Warmth Rule.** No warm accent colour is added to the UI. Warmth on screen belongs to photography (the cello's wood, skin, light). Keep the interface cool so the photo glows.

## Typography

**Display Font:** Cormorant Garamond 500 / 600 / 500 italic (Google Fonts), with Noto Serif TC for CJK, then Georgia.
**Body Font:** Georgia, with Noto Serif TC for CJK.
**Hand Font:** Caveat 600, for the doodle only.

**Character:** A high-contrast Garamond for the moments that are hers (her name, page titles, section headings) over a sturdy, familiar text serif that is easy to read at length on a phone. Mandarin falls through to Noto Serif TC in both stacks, so the two languages share one serif voice.

### Hierarchy
- **Display** (600, clamp(2.75rem, 11vw, 3.25rem) on phones up to clamp(3.5rem, 5.6vw, 5.5rem) on desktop, line-height 1): her name on Home.
- **Headline** (600, 2.6rem → 3.6rem desktop, line-height 1.1, -0.01em, balanced): every `h1` (page titles, the Educator headline).
- **Headline Italic** (500 italic, 2rem → 2.4rem desktop): section headings (Core Values, Lessons, About sections), the Home teaching headline (2.1rem → 2.6rem), the footer sign-off (1.9rem → 2.2rem), "Thank you" and "Or write to me directly" on Contact.
- **Title** (600, 1.5–1.65rem, line-height 1.2): value-card titles and lesson titles.
- **Body** (Georgia 400, 1–1.1rem, line-height 1.6–1.75, measure about 34em): paragraphs and lists.
- **Label** (Georgia 400, 0.95rem, 0.02em): form labels and legends, footer links.
- **Role Caps** (Georgia 400, 0.95rem, uppercase, 0.18em): the single "Cellist" line under her name (and the tagline on `/qr`).

### Named Rules
**The No Eyebrow Rule.** No small tracked label above a heading, and no decorative 01 / 02 numbering. A heading carries itself. Uppercase tracking is reserved for the one role line under her name.

**The Latin-Only Tracking Rule.** Wide letter-spacing is for Latin capitals. Any tracked text gets a `:lang(zh-Hant)` override at a fraction of the spacing (0.06–0.08em).

**The Display-Headings Rule.** Every heading is Cormorant. Never bold Georgia for a heading.

## Layout

Mobile-first. On phones every page is one column with a 1.5rem gutter, starting about 6–7rem from the top to clear the floating header buttons. Reading pages (Educator, About, Contact) keep a column of 560–640px on phones and up to 860px on desktop, with 3rem gutters at 768px and up. Sections are spaced 4rem apart (5rem on desktop), with more space above a heading than below it.

Home is the exception: on phones the portrait comes first (height min(133.33vw, 72svh), so the name peeks above the fold), followed by name, "Cellist", and the actions, so "Cello lessons" is visible on the first screen. From 768px the portrait pins to the left half (sticky, 1.5rem inset, rounded) and the right column scrolls: the intro fills the first screen, then the teaching section, then the footer, always within that column. Contact splits into two columns from 960px (intro and direct channels left, form right).

The footer is never full-width: each page renders it as the last child of its own content column, so it aligns with the text above it.

Breakpoints: 768px (desktop layout), 960px (Contact's two columns).

## Elevation & Depth

Flat by default. Depth comes from tone, not shadow: white Paper surfaces with thin blue borders lie on the Morning Mist background. One soft ambient shadow exists, and it only answers interaction: a value card gains it when hovered or opened. Translucent glass (Morning Mist at 85%, 6px blur) sits behind the floating header buttons so they stay legible over photos; it is a legibility device, not decoration.

### Shadow Vocabulary
- **Response glow** (`box-shadow: 0 4px 24px rgba(93, 138, 168, 0.12)`, `--shadow`): hovered or open value cards only.

### Named Rules
**The Flat-At-Rest Rule.** Nothing carries a shadow at rest. If a surface needs separation, use Paper on Mist and a border line.

**The No Header Bar Rule.** The header has no background strip. Only the two glass pill buttons float over the page; a full-width bar was tried and rejected because it took too much of a phone screen.

## Shapes

Soft, rounded forms with thin lines. Actions are full pills (999px): buttons, header buttons, the Share button. Containers soften to a gentle curve: value cards 16px, the desktop portrait, choice rows and choice segments 12px, text fields 10px. Borders are 1px for fields, rows and cards, and 1.5px for buttons and header pills. Focus rings are a 2px Deep Harbor outline, offset 3px, following the element's own radius.

The site's signature shape is the **four-string divider**: four short horizontal lines, about 3.5rem wide and 10px tall, stepping down in weight (1.75 / 1.4 / 1.2 / 1px) from Misted Blue to Harbor Haze, like a cello's C-G-D-A strings. It marks every turn between sections.

## Components

### Buttons
Quietly confident: one filled main action per screen, everything else outlined.
- **Shape:** full pill (999px), 0.9rem × 2rem padding, 1.05rem text, 0.05em tracking.
- **Primary:** Deep Harbor fill, Paper text. The main action only: "Cello lessons" on Home, "Ask about a trial lesson" on Educator, "Send" on Contact (full-width on phones).
- **Outline:** transparent with a 1.5px Misted Blue border and Deep Harbor text. Secondary actions such as About Me and Contact Me.
- **Hover / Focus:** primary deepens to Deepest Harbor; outline fills with Pale Steel and its border darkens to Air Force Blue (0.2s). Pill-shaped focus ring.
- **Text links with arrow:** "Explore lessons →", "Ask about lessons →": Deep Harbor text with a Harbor Haze underline that darkens on hover, and an arrow that slides 3px.

### Header Pills
- **Style:** 44px tall glass pills (Morning Mist 85% + 6px backdrop blur, 1.5px Harbor Haze border, Deep Harbor text). Language toggle on the left, hamburger on the right; the hamburger is drawn SVG that morphs into an X.
- **Behaviour:** they float with no bar behind them; the empty band between them passes taps through to the page.

### Inputs / Fields
- **Style:** Paper fill, 1px Air Force Blue border, 10px radius, 0.75rem × 0.9rem padding, 1.05rem text, Placeholder Slate placeholders.
- **Hover / Focus:** border shifts to Soft Harbor on hover; focus adds a 2px Deep Harbor outline and a Deep Harbor border.
- **Error:** Rosewood Error border and message.

### Choice Rows and Segments
- **Choice rows** (the required topic on Contact): full-width 52px Paper rows, 1px Air Force Blue border, 12px radius, a drawn radio circle; selected rows get a Deep Harbor border, inset ring and text.
- **Choice segments** (optional lesson details): every group has three answers, laid out as an even row of three equal segments (12px radius, centred text that may wrap to two lines). Selected segments fill with Deep Harbor.

### Value Cards
- **Corner Style:** 16px.
- **Background / Border:** Paper with a Harbor Haze border; Air Force Blue border plus the response glow on hover or open.
- **Behaviour:** the title is the disclosure button and its hit area covers the whole card; the long text expands in place (0.35s exponential ease-out) and is hidden from screen readers while closed. One open at a time.
- **Internal Padding:** 1.5rem (2rem on desktop).

### Navigation
- **Menu:** a full-screen Morning Mist overlay (97%) with large centred links that rise in on a short stagger, the current page underlined in Air Force Blue, and an outlined Share pill.
- **Doodle:** the hand-drawn "click me" / 「點我」 hint (Caveat plus a wobbly SVG arrow) points at the menu button, with a soft light halo for legibility over photos. It shows only at the top of the page, never on `/qr` or error pages, and disappears for good once the menu has been opened.

### Footer
- Strings divider, then a Headline Italic sign-off linking to Contact (omitted where the page's own call to action already invites contact), then email and Instagram as Soft Harbor links with drawn line icons.

### Lesson Lists
- Bullets are the little musical notes ♪ ♫ ♩ ♬ cycling in Soft Harbor. A confirmed client favourite: keep them.

## Do's and Don'ts

### Do:
- **Do** use the four-string divider for every section turn and short rule.
- **Do** keep one filled Deep Harbor button per screen; everything else is outlined or a text link.
- **Do** set every heading in Cormorant: italic 500 for section headings, 600 for titles and `h1`s.
- **Do** give every touch target at least 44px and every form edge at least 3:1 contrast against its surface.
- **Do** use exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) for movement and 0.2s for colour changes, with a `prefers-reduced-motion` alternative.
- **Do** check every new element in Traditional Chinese as well as English.

### Don't:
- **Don't** put eyebrows or decorative section numbers above headings.
- **Don't** use palette blues (Air Force Blue and lighter) for text.
- **Don't** add warm accent colours, gradients, or gradient text; warmth comes from photography.
- **Don't** give surfaces resting shadows or put a background bar behind the header.
- **Don't** span the footer across the full page width or across the Home portrait.
- **Don't** use bold Georgia for headings, or Latin-style wide tracking on Chinese text.
- **Don't** swap the musical-note bullets for generic dots or icons.
