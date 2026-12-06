# Tamam Clinic — sample clinic template

A bilingual (English / Arabic) dental and general-medicine clinic site, rebuilt as a
real Next.js app. Sample content only: the clinic, doctors, prices and guest names are
fictional.

## Stack

- Next.js 16 (App Router, TypeScript), React 19
- Static-export compatible: `NEXT_OUTPUT=export npm run build` writes `out/`
- No runtime data store, no server actions, no runtime disk writes.

## Routes

| Route | Page |
| --- | --- |
| `/[locale]` | Home: hero, book / visit / plan, six services, doctors, prices, hours |
| `/[locale]/services` | All services and how a visit goes |
| `/[locale]/services/checkup` | Check-ups and cleaning |
| `/[locale]/services/fillings` | Fillings and root canal |
| `/[locale]/services/whitening` | Whitening |
| `/[locale]/services/braces` | Braces and aligners |
| `/[locale]/services/kids` | Children's dentistry |
| `/[locale]/services/medicine` | General medicine |
| `/[locale]/doctors` | The three doctors and the clinic |
| `/[locale]/prices` | Price list, insurance, payment |
| `/[locale]/book` | Appointment form (client-side only, sends nothing) and FAQ |
| `/[locale]/credits` | Photograph and typeface credits |

`locale` is `en` or `ar`; Arabic runs right-to-left. `?theme=dark` or `?theme=light`
sets the theme, persisted in `localStorage` under `tamam-theme`.

## Design system: "quiet clinic"

A calm, app-like clinic rather than a marketing page: bone paper, deep emerald, white
cards with 12px corners, and a persistent left rail that holds the wordmark, the
numbered navigation, the opening hours and the phone number.

- **Type**: Instrument Serif for display, Work Sans for text, Rubik for Arabic.
- **Palette (light)**: bone `#f7f6f2`, ink `#121513`, emerald `#0a5c4a`, mint surface
  `#e8f0eb`, line `#e2e0d8`. Dark mode is a green-black `#0e1512` with a pale mint
  brand `#58c3a4`.
- **Signature elements**: the left rail (a slide-over sheet on mobile), a sticky
  "Book a visit" bar on mobile, three numbered visit steps on emerald rules, service
  cards with a single tooth glyph, a price table with dotted leaders and a "from"
  label, initials avatars for doctors, and a sticky price card on service pages.

## Content

All copy, prices and service detail live in `lib/content.ts` as `{ en, ar }` pairs.
Photographs are in `public/img` with their licences on the credits page.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000/en
npm run build
npm run export     # static export to out/
```
