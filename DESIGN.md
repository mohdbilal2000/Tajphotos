# TajPhotos design system

Single source of truth for look and feel. Tokens live in `src/app/globals.css` (`@theme`); the logo in
`src/components/ui/Logo.tsx`. Follow this before adding any new section or component.

## Identity
The Taj Mahal changes colour through the day, so the site is built around time of day: dark, cinematic
ground, warm light, photographs doing the talking. Premium, personal, not a SaaS template.

## Type (two families, decisive contrast)
- Display: Newsreader, **weight 300** for h1/h2, sizes jump 3x or more between display and body.
- UI and body: Archivo. Body 400, prices and labels **700–800**. No 500/600 middle ground for headings.
- Sentence case. No small ALL-CAPS labels above headings. Never Inter, Roboto, Arial or system fonts.

## Colour (dominant + sharp accent)
- Ink `#141210` is the dominant ground (header, hero, tours, footer). Paper `#fdfcfa` is the relief.
- Brass `#c9a227` is the single sharp accent, used on ink only. Mughal green `#1b3a34` is for actions on paper.
- Sandstone `#8a3b22` for links on paper. No purple, no blue gradients, no pure-white cards on white.

## Shape and depth
- Cozy: cards `rounded-[2rem]`, images `rounded-[1.5rem]`, buttons are pills. No hairline-bordered boxes.
- Depth comes from atmosphere (layered radial light on the page background), not borders and shadows together.

## Motion (one orchestrated moment, not scattered effects)
- Page load: hero content reveals in a staggered sequence (`.stagger`).
- Scroll: cards and section headers rise once as they enter (`.reveal`, CSS scroll-driven, no JS).
- Everything stops under `prefers-reduced-motion`.

## Do not
- Eyebrow labels, icon-tile-over-heading rows, centred hero + three feature cards, carousels that auto-rotate
  without a pause control, fabricated reviews, fixed prices (always "from").

## Content rules
Starting-from prices only, "subject to availability", licensed guide / professional driver /
Government-authorised photographer, never invent facts. Real photos only (`src/content/guest-photos.ts`).
