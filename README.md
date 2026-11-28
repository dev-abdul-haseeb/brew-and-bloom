# Brew & Bloom — specialty coffee roasters

A multi-page coffee shop site in a **riso-print × Swiss grid** style: cream paper, two inks (fluoro orange + cobalt) printed slightly out of register, halftone shading and big variable-width type.

**Stack:** Next.js 15 (App Router, static export) · React 19 · TypeScript · Motion · Lenis

## Run it

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # static site in out/
```

## Pages

- **Home:** pour-over hero (fills as you scroll), flavour wheel, origins list, roast stages, subscription teaser, brew guides, cafés, reviews, newsletter
- **Shop:** `/shop/`, with 20 products, category and roast filters, and sorting
- **Product pages:** `/shop/[slug]/`, with size, grind and quantity, tasting profile, and details
- **Subscribe:** `/subscribe/`, a plan builder with live pricing that adds the plan to the bag
- **Brew guides:** `/brew/` and `/brew/[slug]/`, five recipes, each with a follow-along timer
- **Cafés:** `/cafes/`, an illustrated map, opening hours and a live "open now" badge
- **About and FAQ:** `/about/`, `/faq/`
- **Bag and checkout:** `/cart/`, `/checkout/`. The checkout is a demo: no payment is taken.

## SEO

Every page has its own title, description, canonical URL and Open Graph image. JSON-LD covers Organization, WebSite, Product, BreadcrumbList, ItemList, HowTo and FAQPage. There is also a sitemap, `robots.txt` and a web manifest.

> Before you deploy, change `SITE_URL` in `src/lib/site.ts`. It is currently a placeholder domain.

Photos come from Unsplash and are self-hosted in `public/images/`.
