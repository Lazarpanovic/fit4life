# Fit4Life Hub

Website for Fit4Life Hub in Belgrade, built around the Longevity–Performance concept and its five pillars: Health, Performance, Longevity, Balance and Testing. The site is available in Serbian and English.

## Stack

- **Next.js 16** (Pages Router, Turbopack), **React 19**, **TypeScript 6**
- **Tailwind CSS v4**: design tokens live in `src/styles/globals.css` (`@theme`)
- **Geist** through `next/font`, served locally
- **Leaflet / react-leaflet** with OpenStreetMap tiles for the contact map
- **pnpm** as the package manager, **Node 24**

## Getting started

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000/sr (Serbian) or http://localhost:3000/en (English). Visitors who land on `/` are sent to their language by `proxy.ts`, based on the Vercel country header and `Accept-Language`.

### Environment variables

Create `.env.local` with:

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ID` | Endpoint for the contact and program forms (Formspree) |
| `NEXT_PUBLIC_GOOGLE_ACCOUNT_ID` | Google Analytics measurement ID (optional) |

### Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm start` | Serves the production build |
| `pnpm lint` | ESLint 9 (flat config) |
| `pnpm typecheck` | TypeScript check without emitting |
| `pnpm format` | Prettier over `src` |
| `pnpm test` | Node test runner (`scripts/hub.test.cjs`) |

`scripts/generate-seo-images.cjs` regenerates the social share images in `public/og`.

## Pages

| Route | Content |
| --- | --- |
| `/` | Home: hero, concept statement, the five pillars, programs, free tools, team, testimonials, resources, contact |
| `/programs`, `/programs/[id]` | Program catalog and program details with pricing plans |
| `/trainers` | Team |
| `/resources`, `/resources/[id]` | Articles |
| `/contact` | Contact actions, form and map |
| `/sitemap.xml` | Generated sitemap with hreflang alternates |

## Home page highlights

- **Hero:** photo with a soft overlay that leans with the pointer, a pillar card whose columns fill in turn, and a row of trainer faces that open their bios.
- **Scroll scenes:** the statement lights up word by word, the program fan, the pinned programs rail, the stacked pillar cards and the footer wordmark are all driven by `useScrollProgress` or CSS view timelines.
- **Free tools:** daily calories (Mifflin–St Jeor), one-rep max (Epley), heart-rate zones (Tanaka / Karvonen) and a longevity habit score.
- **Testimonials:** choosing a member morphs their small card into the large quote using the View Transitions API.
- **Resources:** an article index whose photos unveil as they scroll into view.

All motion respects `prefers-reduced-motion`. Animations stick to transform and opacity, so scrolling stays at 60 fps.

## Project structure

```
src/
  components/   header, footer, hub UI (buttons, cards, tools, team, testimonials…)
  data/         business data: programs, trainers, resources, testimonials
  hooks/        scroll progress, reduced motion, count-up, catalog, page reveal
  i18n/         translations (sr.ts, en.ts) and useTranslation
  pages/        routes
  styles/       globals.css (tokens, scenes, keyframes) and fonts
  utils/        SEO helpers and structured data
  views/        page sections
public/         photos, trainer cut-outs, icons, share images
proxy.ts        language redirect (Next 16 replacement for middleware)
```

## Content and documentation

- Business data is in `src/data/data.ts`. Copy for both languages is in `src/i18n/sr.ts` and `src/i18n/en.ts`.
- Brand assets: `public/fit4life-assets/README.md`. Web paths: `public/assets/fit4life`.
- Design notes: [`DESIGN.md`](DESIGN.md), [`PRODUCT.md`](PRODUCT.md) and [`docs/fit4life-hub-design-system.md`](docs/fit4life-hub-design-system.md).
- Tests never send messages to external services.
