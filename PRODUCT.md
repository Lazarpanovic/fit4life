# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Everyone who might walk into the hub, weighted equally: local recreational members looking for a gym, wellness, spa and massage; professional and young athletes who need structured performance training and testing; busy professionals after health, energy and balance alongside work. They arrive curious, usually on a phone, and want to understand the place before they reach out.

## Product Purpose
Fit4Life Hub's website is a presentation site. The visitor's job is to get the whole picture: the hub and what it offers, the concept, the programs, the trainers, what members say, and how to get in touch. Nothing is bought or booked online yet. Success means a visitor leaves understanding the hub and knowing how to contact it, after an experience that felt modern, fast and smooth.

## Positioning
Three things together set the hub apart from the gyms around it:
- the Longevity–Performance concept, built on five pillars (Health, Performance, Longevity, Balance, Testing), with testing as a foundation;
- expert trainers with a personal plan and coaching;
- a premium space and experience.

## Operating Context
The site is bilingual: Serbian at `/sr` and English at `/en`, both sharing the same routes. Pages:
- Home
- Programs list and program detail (pricing plans, chosen with `pricing_plan`)
- Trainers (with a trainer dialog)
- Resources list and article
- Contact, with a Formspree form and a Leaflet map

## Capabilities and Constraints
- **Stack:** Next.js 14 pages router, Chakra UI v2, CSS Modules, embla-carousel, react-leaflet, i18n in `src/i18n`.
- **Must keep:** routes, business data in `src/data/data.ts`, forms, the i18n setup and SEO metadata.
- **Performance is a hard requirement.** The previous redesign was rejected partly for feeling slow and laggy, so animations stay smooth and cheap.
- **Wanted, not built yet:** free fitness tools anyone can use, for example a BMI calculator. These must compute real results from the visitor's own input.

## Brand Commitments
- **Name:** Fit4Life Hub.
- **Slogan:** "Longevity – Performance Concept".
- **Logo:** a green infinity mark with a figure, gradient #16AA33 → #74DD27 → #CAEF45. Files are in `public/assets/fit4life/`.
- **Must stay:** the original group-training hero photograph (`public/hero-section.jpg`) and the five concept pillars with their messages (Better Today, Higher Tomorrow, More Years, Fuller Life, Clearer Answers). Where and how the pillars appear is open.
- **Colour preference:** the owner wants green (modern, refined) combined with beige so the site follows the logo.

## Evidence on Hand
The following real content is in `src/data/data.ts` and `src/i18n/*`:
- Programs: 4, with prices (from $200/month) and Basic/Standard/Pro plans.
- Trainers: 4, with cut-out portraits.
- Services: 6.
- Resources: 3 articles.
- Testimonials: 4, with photos.
- Contact details.

Photographs are in `public/`. No press, client logos, ratings or business statistics exist, and none may be invented.

## Product Principles
- Show the whole hub clearly before anything else: overview first, depth one click away.
- Simple and calm, with one or two moments of real wow, never decoration for its own sake.
- Every motion has to feel smooth on a mid-range phone, or it does not ship.
- The concept (five pillars, testing) is what makes the hub different, so it must be understandable, not just decorative.
- Useful beats promotional: free tools give value before contact.

## Accessibility & Inclusion
The existing commitments stay:
- reduced-motion support;
- keyboard focus;
- semantic landmarks;
- WCAG AA contrast;
- Serbian Latin glyphs (č ć š ž đ) in every font.
