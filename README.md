# HALE — Dark Clothing Rail | Shopify Demo Store

An **original rebuild** from the SmartDuke Technologies Facebook reel
"A Shopify Theme" (reel 15 in the SmartDuke catalog, 8.3k views):
"Hale for Shopify" — a dark clothing rail (jackets) with a Shopify
demo-store feel. No source code, assets, or branding from SmartDuke
or Shopify were copied — all code, copy, and visuals here are original.

## What it is

Near-black demo store (`#0f0f10`, white text, electric-lime `#d4ff3f`
and violet `#8b7cff` accents) with Shopify-style clean product cards:
a horizontal rail of 9 jackets (leather, bomber, parka, denim —
$120–$420, demo prices) hanging on SVG hangers under a pulsing glow,
plus a collection grid below. Deliberately distinct from the sibling
`hale-clothing-rack` (light/airy) and from `hangar-shopify-rail`
(industrial/amber).

## Key interactions (all working)

- **The rail** — horizontal scroll + drag, arrow buttons, filters
  (All / Leather / Bomber / Parka / Denim), live search, and sort
  (featured / price low→high / high→low).
- **Quick-view modal** — per garment: size selector XS–XL (some sizes
  sold out and disabled; XS −$10, L +$10, XL +$20, so the price
  updates live per variant), colour selector that recolors the SVG
  garment live, quantity stepper, add to cart.
- **Collection grid** — the same 9 garments as Shopify-style cards
  (image area, title, price, "Quick add" that adds the default
  variant, colour dots, available sizes).
- **Cart drawer** — quantities, remove, clear, subtotal, free-shipping
  progress bar (free over $200, otherwise $12), validated demo
  checkout (name / email / address / city) with a demo order number
  (`HALE-####`) and confirmation. No payment is taken. Cart persists
  in `localStorage`.
- **Shopify demo-store feel** — announcement bar ("Free shipping over
  $200 — demo store"), header with EN/عربي language switcher, cart
  badge with pop animation, footer demo-store note.
- **Bilingual EN/AR** — full RTL for Arabic, language preference saved
  to `localStorage` under `hale-shopify-lang`, locale keys with exact
  EN/AR parity.
- **Newsletter** — email validation with success / error states.
- All visuals are CSS/SVG only — no external photos.

## Run

```sh
npm install
npm run build   # tsc + vite build
npm run dev     # local preview
```

## Caveat

This reel was documented from its grid thumbnail only — Facebook's
login wall blocked watching it in full — so this is a faithful
interpretation of the type (a dark Shopify clothing rail of jackets),
not a frame-by-frame copy of the paid Hale for Shopify template.
Garment names, colours and prices are original inventions in that
spirit.
