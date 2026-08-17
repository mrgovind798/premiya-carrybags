# Premiya Carry Bags Enterprises — Website

A premium B2B manufacturing website built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build       # production build -> dist/
npm run preview     # preview the production build
npm run lint         # oxlint
```

## Editing company details

Everything that changes per-business (phone, WhatsApp number, email, address, social links, CTA text) lives in **one file**:

```
src/config/company.ts
```

Update the values there and they propagate through the header, hero, quote form, contact section, footer, WhatsApp button and mobile sticky bar automatically. In particular:

- `contact.whatsappNumber` — digits only, country code first (e.g. `919876543210`), used to build every WhatsApp deep link.
- `contact.phoneDial` — used for `tel:` links.
- `location.addressLine` — currently a placeholder; replace once the unit address is confirmed.

## Editing products / industries / process steps

- `src/data/products.ts` — the 8 product categories shown in the Products grid and product detail modal. Specs (GSM, MOQ, sizes) are intentionally generic placeholders — update with real figures once confirmed.
- `src/data/industries.ts` — the industries grid.
- `src/data/process.ts` — the 8-step manufacturing timeline.

## Product imagery

The site currently uses a custom SVG illustration system (`src/components/BagIllustration.tsx`) instead of stock photography, so the brand identity stays consistent and nothing looks like generic placeholder imagery. To swap in real product photography:

1. Add optimized `.webp` images to `src/assets/products/` (e.g. `paper-kraft-carry-bag.webp`).
2. Replace the `<BagIllustration variant="..." />` usages in `ProductCard.tsx`, `ProductModal.tsx`, `Gallery.tsx`, `Hero.tsx`, `CustomPrinting.tsx`, `Quality.tsx` and `About.tsx` with `<img>` tags pointing at the new assets (add `loading="lazy"` and descriptive `alt` text).

## Notes on content

Per the original brief, no unverified business facts (founding year, years in operation, employee count, client counts, certifications, production capacity) are included anywhere in the copy or structured data. Wherever real information wasn't available, a clearly editable placeholder was used instead (address, phone number, MOQ, GSM).

## Structure

```
src/
├── components/     # one component per section, no giant App.tsx
├── data/           # products.ts, industries.ts, process.ts
├── config/         # company.ts — single source of truth for contact info & CTAs
├── App.tsx
├── main.tsx
└── index.css       # Tailwind v4 theme tokens (colors, type, animation)
```
