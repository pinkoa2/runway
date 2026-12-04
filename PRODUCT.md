# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: parents looking for a cello teacher for their child.** Usually on a phone, often comparing teachers, and deciding whether this person is trustworthy, experienced with kids, and practical (where, when, how much). They read in English or Traditional Chinese (Taiwan).
- **Secondary: adult learners** starting or returning to the cello and booking for themselves.
- Also served, not designed around: people Ting-Chen meets in person who scan her `/qr` card, and anyone checking her out as a performer or collaborator.

## Product Purpose

The personal site of Ting-Chen Chen (陳婷辰), cellist and cello teacher. **Success right now means lesson inquiries**: a visitor understands who she is and how she teaches, then sends a message through the contact form (or emails / messages her on Instagram). Performance and collaboration inquiries are welcome but secondary.

## Positioning

A Berklee-trained cellist with years of hands-on teaching experience with young children in Boston, now based in Taiwan, teaching in person there and remotely anywhere, in English or Mandarin. Her teaching philosophy treats music as part of the fabric of life: foundation, growth, finding your own voice, and joy (the four core values on `/educator`).

## Operating Context

- Ting-Chen is not actively advertising the site yet, but it is **live** (tingcellostudio.org, auto-deployed on every push to `main`). Anything merged is public: no filler or placeholder text that reads as unfinished content.
- Visitors arrive mostly on phones: from word of mouth, Instagram (@tingzhen0518), or the QR card she shows in person.
- Inquiries go to her by email (Formspree form → tingcellostudio@gmail.com). There is no booking calendar; she replies personally.
- Ting-Chen also works on this repo with Claude. Open content questions live in `TODO.md`, which any session updates as items are answered.

## Capabilities and Constraints

- **Lessons:** private cello lessons (all levels, remote or in person) and cello ensembles (for students with basic technique and sight-reading). In-person lessons happen only in **Taiwan** (city/area not yet specified). Remote lessons are available anywhere (time zone: Taiwan).
- **Who she teaches:** anyone. Children (extensive experience), teens, and adults (less experience so far, but she is happy to teach them).
- **Trial lessons:** she is open to offering one. Length, cost and format are **undecided**.
- **Pricing:** **undecided**. Do not invent rates or phrases like "affordable".
- **Bilingual:** every user-facing string exists in English and Traditional Chinese (`zh-Hant`). Both are first-class; the Mandarin side is especially important for families in Taiwan, so Mandarin is the default language (prerendered pages and the fallback), while English-first browsers still get English.
- Contact submissions are always sent in English regardless of the UI language.

## Brand Commitments

- Name: Ting-Chen Chen / 陳婷辰. Site name pattern "Ting-Chen Chen · Cellist".
- Voice: first person, warm, personal and unhurried; she speaks directly to the visitor ("I'd love to hear from you"). Never salesy, no urgency tactics, no promised reply times.
- The little musical-note bullets (♪ ♫ ♩ ♬) on the lessons lists are a confirmed favourite and stay.

## Evidence on Hand

- **Training:** a master's degree from Berklee in Boston (exact institution and program name to be confirmed: Berklee College of Music vs. The Boston Conservatory at Berklee).
- **Performing:** about two years of varied performances around Boston. Specific venues and ensembles have not been provided yet.
- **Teaching:** extensive experience teaching young children in Boston.
- **Assets:** a professional portrait (`static/portrait-*.webp`, `portrait.jpg`, `og-image.jpg`); a recital clip (IMG_1198) is the fallback for a future Listen section. No teaching photos chosen yet.
- **Absent, and must not be fabricated:** testimonials, student names or results, prices, trial-lesson terms, a teaching address, performance dates, press, awards. Photos of students may only be used with the student's (or parents') consent.

## Product Principles

1. **Answer the parent's questions.** Who she is, whether she is good with kids, where/how lessons happen, and how to start. Put practical facts where a parent on a phone finds them quickly.
2. **Only state what is true and confirmed.** When a fact is missing, leave it out and add it to `TODO.md` rather than writing around it.
3. **Equal in both languages.** A feature or fact is not done until it reads naturally in English and Traditional Chinese.
4. **Personal, not corporate.** It should feel like hearing from Ting-Chen herself, with the cello and her portrait at the centre.
5. **Make getting in touch easy.** Every page leads naturally to the contact form or a direct channel.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast, 3:1 for form field edges and other non-text UI, 44px touch targets, full keyboard use, screen-reader-friendly disclosures, `prefers-reduced-motion` respected. Text works in both Latin and CJK scripts (no Latin-style wide tracking on Chinese).
