# To-do

A living list of what the site still needs. **Claude keeps this up to date:** when an item is answered or built, tick it, add the answer where it says so (`PRODUCT.md` for facts, `src/lib/i18n.ts` for copy), and move it to *Done* with the date. Add new items whenever a gap turns up. Anything not answered here stays off the site rather than being guessed.

## Needed from Ting-Chen

### Teaching facts
- [ ] **Where in Taiwan** in-person lessons happen (a city or area is enough, no address).
- [ ] **Trial lesson**: is it free or paid, and how long is it (e.g. 30 minutes)?
- [ ] **Pricing**: actual rates, or decide to say "ask about rates" for now.
- [ ] **Youngest age** she'll take (e.g. "from age 5").
- [ ] **Remote lessons**: which platform (Zoom, Google Meet, LINE…), and any notes about time zones.
- [ ] **Lesson length options** (30 / 45 / 60 minutes?) and how often (weekly?).
- [ ] **Ensembles**: is the cello ensemble running now, and where/when?

### About Me (the page currently says "More coming soon.")
- [ ] **Exact degree**: the institution and program name for her master's (Berklee College of Music, or The Boston Conservatory at Berklee?) and the year.
- [ ] **Earlier training**: undergraduate school, teachers, or programs she'd like named.
- [ ] **Boston performances**: a few ensembles, venues, festivals or highlights from her two years there.
- [ ] **Teaching background**: where she taught kids in Boston (school, studio, program) and for how long.
- [ ] **In her own words**: a few sentences about why she plays and teaches. Claude can draft from the facts above for her to edit.

### Media
- [ ] **A performance clip or recording** for a Listen section (the recital clip IMG_1198 is the fallback).
- [ ] **A teaching photo** for the Educator page, with consent from anyone else in it (and parents, for children).
- [ ] **Upcoming performances**, if any, and whether she'll keep a list updated.
- [ ] **Testimonials**: one or two quotes from past students or parents, with their permission and how they'd like to be named.

### Approvals (copy Claude wrote on 2026-12-03)
- [ ] Footer sign-off: "Let's make music together." / 「一起來玩音樂吧。」
- [ ] Educator links: "Ask about lessons" / 「詢問課程」 and "Ask about a trial lesson" / 「詢問體驗課」

## Ready to build (no new info needed)
- [ ] **Mention children in the lessons copy.** The Educator intro says "beginners, advanced students, and adults", but she teaches kids (her main experience) and the form offers "A child". Update in both languages.
- [ ] **Decide on `.impeccable/`**: commit it (keeps critique history) or add it to `.gitignore`.

## Build once the info above arrives
- [ ] **About Me page**: replace "More coming soon." with the real bio.
- [ ] **Lessons FAQ** on Educator: location, ages, trial lesson, pricing, remote lessons.
- [ ] **Listen section** on Home with the performance clip.
- [ ] **Teaching photo** on Educator.
- [ ] **Performances list** (only if she'll keep it current).

## Done
- [x] 2026-12-03: Impeccable critique and audit of the whole site, with fixes (accessibility, fonts, footer, strings divider, lessons path).
- [x] 2026-12-03: `PRODUCT.md` written with `/impeccable init`.
- [x] 2026-12-03: `DESIGN.md` (and `.impeccable/design.json`) generated with `/impeccable document`. North Star: "The Quiet Practice Room"; flat by default.
