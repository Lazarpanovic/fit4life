# Fit4Life Hub — Design System

Modern, photo-led and calm: warm sand ground, deep forest fields, and the logo's
green ramp as the one bright signal. Built with Tailwind CSS v4; every token
lives in `src/styles/globals.css` (`@theme`).

## Colour

| Token | Value | Use |
|---|---|---|
| `sand` | `#F1EDE4` | Page ground |
| `sand-2` | `#E6E0D1` | Tinted panels (tools, cards) |
| `paper` | `#FBF9F4` | Cards, forms, dialogs |
| `ink` | `#0C1A12` | Text, header pill, footer |
| `ink-soft` | `#536157` | Secondary text |
| `forest` / `forest-2` / `moss` | `#0F2A1B` / `#173A26` / `#24513A` | Dark fields |
| `mint` / `mint-2` | `#E2EECB` / `#D3E6B0` | Soft green cards (calm stand-in for the ramp) |
| `leaf` → `grass` → `lime` | `#16AA33` → `#74DD27` → `#CAEF45` | The logo ramp |

- `bg-brand`: the logo ramp as a fill, kept for primary buttons, the featured price tile and badges. Large cards use `mint` instead, so the bright ramp stays a small signal.
- `text-brand`: the same ramp set in type. It is used only for the footer wordmark and the 404/500 numerals.

## Type

- **Geist** carries everything: one calm grotesque with full Serbian Latin. Headings use weight 500, −0.035em tracking (`display` utility).
- **Scale is deliberately quiet:** section titles 28–46px, page titles 32–60px, the hero 36–78px, body 14.5–16px. Nothing shouts; whitespace does the work.
- **Two-tone headlines:** `<Accent>` fades the last third of a title to 45% opacity, so long titles read in two beats.
- `<Chip>` is a small pill label with the brand dot, placed above section titles.

## Responsive

- **Phone (<640):** single column; collections (programs, trainers, testimonials, resources) become swipe strips that peek the next card; the about photo sits above its copy; trainer catalog in two columns.
- **Tablet (640–1023):** two-column bentos, four-column trainers, header shows language + CTA + menu.
- **Desktop (≥1024):** the full bento grids, pinned programs rail and sticky pillar stack.

## Form

- **Radii:** panels use `rounded-panel` (2.25rem) and inner cards 22–28px. Buttons, chips, filters and the header are full pills.
- **Inset panels:** hero, page headings, pillars, tools, contact and footer sit inset 8–12px from the viewport edge.
- **Buttons:** `HubLink` / `HubButton` with the variants `brand`, `dark`, `light`, `outline`, `outlineLight`, `text` and `textLight`. On hover, the arrow slides through its circle.
- **Cut-out people:** trainers and program personas are the project's own transparent PNGs, set on colour fields (`trainerTone`, `programTone`).

## Interaction

- **Hero:** the photo leans a little toward the cursor; the pillar card cycles through the five pillars (segments choose one, hover pauses); the team faces spread on hover and open each trainer's bio.
- **Statement:** inline photos pop in as the words light up; four programme photos fan out as the section scrolls through and link to their programmes.
- **Tools:** calories and macros (Mifflin–St Jeor, donut), 1RM and working loads (Epley), heart-rate zones (Tanaka, Karvonen with resting pulse) and a longevity score (six habits, WHO guidance) with personal tips.
- **Team:** panels that widen on hover (desktop) or unfold on tap (phone, tablet); every cut-out sits in the same box so all trainers share one scale.
- **Members:** one story set large, auto-advancing while on screen, with the members as selectable rows.
- **Resources:** an index list; with a mouse, the row's picture follows the cursor.
- **Buttons:** the label rolls up and an identical copy rises in; the arrow turns to a diagonal.
- **Header:** dark glass (55% ink, blur) so the page shows through.

## Motion

Every animation moves transform and opacity only. `prefers-reduced-motion` turns all of it off.

- **Reveal:** `data-reveal` makes an element fade up once, and `data-stagger` delays its children in turn. `data-reveal="clip"` opens a picture like a shutter. The `use-page-reveal.ts` hook drives all three.
- **Scroll scenes:** `use-scroll-progress.ts` writes `--p` (0→1) to an element. It uses one passive listener per scene, which idles off screen.
  - The hero photo drifts and its copy lifts away.
  - The statement lights up word by word.
  - The programs track slides sideways while pinned (desktop only).
  - The footer wordmark rises.
- **Sticky stack:** the five pillar cards stack on top of each other using pure CSS `position: sticky`.
- **Count-up:** the home stats count up once (`use-count-up.ts`).
- **Scroll-driven entrances:** `data-scroll="rise"` and `data-scroll="zoom"` use CSS view timelines, so phones get scroll animation too; the programs rail pins and slides sideways on every screen tall enough.
- **Footer:** the wordmark's letters rise one after another; back-to-top carries a ring that fills as the page is read; a live Belgrade clock.
- **Header:** a floating glass pill that hides while scrolling down and returns on scroll up.
- **Page transition:** the old page settles out in 160ms and the new one rises in over 520ms (`page-transition.tsx`).
- **Dialogs:** the menu and trainer bio are native `<dialog>` elements, which handle focus trapping, Escape and inertness. They enter through `@starting-style`.
