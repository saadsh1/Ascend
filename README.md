# ASCEND — Next.js storefront

Next.js App Router conversion of the supplied ASCEND-spacing-fixed.html. The original one-page storefront, styling, artwork, animations and spacing correction are retained.

## Run locally

Requires Node.js 20.9+ and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm start
```

For Vercel, push the extracted project to a GitHub repository, then import it into Vercel. Choose Next.js, keep the project root at the directory containing package.json, and use the defaults (or npm ci and npm run build). No environment variables are required.

## Structure

```
app/                    Root layout, metadata, favicon and home page
components/             Header, hero, store sections, footer and interactive client components
lib/slides.js           Hero slide text and image paths
styles/site.css         Original cascade, with the corrected mountain section spacing
styles/fonts.css        Self-hosted typeface definitions
public/images/          Extracted original image assets
public/fonts/           Local WOFF2 fonts and license files
tests/                  Structure, assets and spacing regression checks
```

## Features

- Next.js and React JSX (no iframe or embedded HTML document).
- Three-slide hero carousel with local GSAP and ScrollTrigger.
- Responsive product grid and category filters.
- React shopping bag with adding, removing and total calculation.
- Interactive shoe detail markers and back-to-top control.
- Original section and footer design, artwork, fonts and favicon.
- Corrected mountain-to-gymwear spacing, with the scroll effect using the existing section height.
- Accessible reduced-motion behaviour, original anchor links and active slide accessibility.

## Limitations

The original is a **concept storefront**. The shopping bag is local in-memory state and resets when the page reloads. Checkout, inventory, payments, authentication and order management are not connected. A commerce backend is required before accepting real orders. All prices and product details are from the supplied HTML.

No images were re-encoded. Local font files include their licenses. Build outputs and node_modules are intentionally not included in the ZIP; install the locked dependencies with npm ci.
