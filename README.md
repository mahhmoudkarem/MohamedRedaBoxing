# Mohamed Reda Boxing Academy — QR Pages

Angular 22 (standalone + SSR prerender) · Tailwind CSS v4 · Vercel
English by default + Arabic button (RTL) — same `LanguageService` pattern as Emad Hassan.

## Concept

Every QR code at the academy opens its own page (separate route):

| QR | Route | Status |
|---|---|---|
| About the Academy | `/about` | ✅ done |
| Little Champs (5–7) · Boxing Cubs (8–10) · Junior (11–13) · Teen (14–17) · Adult (18–34) · Masters (35–55) · Junior Girls (10–13) · Teen Girls (14–18) · Women's (18+) · Private Training | coming soon | ⏳ waiting for client data |

`/` and any old link redirect to `/about`.
Open the Arabic version directly: `/about?lang=ar`

## Run

```bash
npm install
npm start          # http://localhost:4200/about
npm run build      # sitemap/robots + prerender
```

## Editing content (no component changes needed)

| Change | File |
|---|---|
| About page texts (en + ar), numbers, photos | `src/app/core/data/about.json` |
| Branches, addresses, phones, WhatsApp, Maps links | `src/app/core/data/branches.json` |
| Buttons / UI labels | `src/app/core/data/ui.data.ts` |
| Social media, YouTube video, domain, credit | `src/app/core/config/site-config.ts` |
| Photos | `public/images/photos/` |

## Adding a new QR page (program)

1. `src/app/features/<program>/pages/<program>/` (component)
2. Route in `src/app/app.routes.ts` + `src/app/app.routes.server.ts` (Prerender)
3. Path in `scripts/generate-seo.mjs` (sitemap)
4. The WhatsApp button: `join.open('…program name…')` — the message includes the program + the chosen branch.

## Structure

```
src/app/
├── core/
│   ├── config/site-config.ts
│   ├── data/          about.json · branches.json · ui.data.ts · academy.data.ts
│   ├── models/        About.ts · Branch.ts
│   ├── services/      LanguageService · WhatsappService · JoinService · AnalyticsService
│   └── utils/format.ts
├── layouts/main-layout/          top-bar + page + footer + bottom-bar + join-sheet
├── shared/
│   ├── components/    top-bar · bottom-bar · site-footer · join-sheet · branch-card
│   │                  photo-gallery · section-heading · social-links
│   └── directives/    reveal.ts · count-up.ts
└── features/about/
    ├── pages/about/
    └── components/    about-hero · legacy-stats · video-section · vision-mission
                       parents-promise · journey-cta · branches-section · social-section
```
