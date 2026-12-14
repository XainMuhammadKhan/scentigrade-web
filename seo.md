# Scentigrade° — Complete SEO, Technical & E-Commerce Discoverability Implementation Plan

> **Purpose:** This document is a complete, execution-ready blueprint covering all **19 core SEO items** plus **9 high-impact e-commerce additions** (28 items total) tailored specifically for the **Scentigrade°** Next.js 15 (App Router) storefront.
>
> **Who this is for:** A human developer or an AI coding agent can follow this file top-to-bottom as a checklist to implement, verify, and ship every in-code item without breaking the existing obsidian-and-gold design system.

---

## 0. Project Context & Guardrails (Read Before Implementing)

### Repository Architecture
- **Framework:** Next.js 15 App Router (`app/`) + shared client components (`components/`) + data modules (`lib/`).
- **Preview Compatibility:** `src/App.tsx` and `vite.config.ts` exist for Figma Make Vite previews. Do **not** break imports shared between `app/` and `src/`. Keep Next.js-only server exports (`metadata`, `generateMetadata`, `sitemap.ts`, `robots.ts`, `not-found.tsx`) inside `app/`.
- **Styling:** Global styles live in `app/globals.css`, `app/campaign.css`, and `app/palette.css`. Preserve the existing obsidian (`#0B0B0D` / `#080808`) and metallic gold (`#D4AF37`, `--gold-foil`, `--gold-halo`) theme on every new UI element (breadcrumbs, 404 page, etc.).
- **Base URL Environment Variable:** Introduce a single canonical site URL constant in `lib/seo.ts`:
  ```ts
  export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://scentigrade.com').replace(/\/+$/, '')
  export const SITE_NAME = 'Scentigrade°'
  ```
  All `sitemap.ts`, `robots.ts`, canonical URLs, Open Graph URLs, JSON-LD `@id` / `url` fields, and `llms.txt` must derive from `SITE_URL` so switching staging/production domains is a one-line env change.

### Critical Dev Server Warning
- **Never run `next build` while `npm run dev` (`next dev`) is running** in another terminal — `next build` overwrites `.next/server/vendor-chunks/` and causes `MODULE_NOT_FOUND` 500 errors in the running dev server. Always verify with `tsc --noEmit` first, and only run `next build` when `next dev` is stopped (or clear `.next` before restarting `next dev`).

---

## Master Execution Phases (Recommended Order for an AI Agent)

Execute in this order to avoid rework and merge conflicts:

| Phase | Scope | Items Covered |
| --- | --- | --- |
| **Phase 1** | SEO Foundation & Crawlability | #1, #2, #3, #17, #18 |
| **Phase 2** | Per-Page Metadata, Canonicals & Social Sharing | #4, #5, #6, +20 (OG/Twitter), +21 (Favicon/Manifest) |
| **Phase 3** | Structured Data (JSON-LD) & Breadcrumbs | #10, +23 (Breadcrumbs + Schema) |
| **Phase 4** | On-Page Semantics, Links & Custom 404 | #7, #8, #9, #11, #12, +22 (Custom 404), +25 (Accessibility) |
| **Phase 5** | Images, Core Web Vitals, Mobile & Headers | #13, #14, #15, +24 (Security & Caching Headers) |
| **Phase 6** | Deployment, Analytics & Off-Site Growth | #16, #19, +26 (GSC/GA4/Pixel), +27 (Reviews Schema), +28 (Local SEO) |

---

# Part A — The 19 Core SEO Items

---

## 1. Add `sitemap.xml`
- **Status:** Missing
- **Priority:** High (Must-Have)
- **Target File:** `app/sitemap.ts`
- **How to Implement:**
  1. Create `app/sitemap.ts` exporting a default function returning `MetadataRoute.Sitemap`.
  2. Include:
     - Homepage: `/` (`priority: 1.0`, `changeFrequency: 'weekly'`)
     - Every product from `lib/products.ts`: `/products/${p.slug}` (`priority: 0.9`, `changeFrequency: 'weekly'`)
     - Every collection from `lib/collections.ts`: `/collections/${c.slug}` (`priority: 0.85`, `changeFrequency: 'weekly'`)
     - Core informational pages: `/about`, `/store-locator`, `/spot-a-fake`, `/contact`, `/track-order` (`priority: 0.6`, `changeFrequency: 'monthly'`)
     - Policy pages: `/shipping-policy`, `/return-policy`, `/privacy-policy`, `/terms-of-service` (`priority: 0.3`, `changeFrequency: 'yearly'`)
  3. **Exclude** private/transactional routes from the sitemap: `/login`, `/signup`, `/account`, `/wishlist`.
- **Verification:** Visit `/sitemap.xml` and confirm valid XML containing every public route with absolute `SITE_URL` links.

---

## 2. Add `robots.txt`
- **Status:** Missing in Next.js (`vite.config.ts` only has a preview middleware)
- **Priority:** High (Must-Have)
- **Target File:** `app/robots.ts`
- **How to Implement:**
  1. Create `app/robots.ts` returning `MetadataRoute.Robots`:
     - `userAgent: '*'`
     - `allow: '/'`
     - `disallow: ['/account', '/login', '/signup', '/wishlist', '/api/']`
     - `sitemap: `${SITE_URL}/sitemap.xml``
     - `host: SITE_URL`
- **Verification:** Visit `/robots.txt` and confirm `Allow: /`, disallowed private paths, and the `Sitemap:` directive.

---

## 3. Remove `noindex` Tags
- **Status:** Audit Required
- **Priority:** High (Critical before launch)
- **Target Files:** `app/layout.tsx`, `.figma/make/site.json`, all `app/**/page.tsx`
- **How to Implement:**
  1. Inspect `.figma/make/site.json` — ensure `"robots": { "index": true }` (if `false`, Figma preview injects `<meta name="robots" content="noindex, nofollow">`).
  2. In `app/layout.tsx`, explicitly set default robots metadata for public pages:
     ```ts
     robots: {
       index: true,
       follow: true,
       googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
     }
     ```
  3. Intentionally set `robots: { index: false, follow: false }` **only** on private utility pages (`/login`, `/signup`, `/account`, `/wishlist`) so Google doesn't waste crawl budget on auth screens.
- **Verification:** Inspect rendered HTML `<head>` on `/`, `/products/nocturne-oud`, and `/collections/all` to verify zero `noindex` tags exist on public pages.

---

## 4. Add Canonical Tags
- **Status:** Missing
- **Priority:** High (Must-Have)
- **Target Files:** `app/layout.tsx`, `lib/seo.ts`, every `app/**/page.tsx`
- **How to Implement:**
  1. Add `metadataBase: new URL(SITE_URL)` in `app/layout.tsx`.
  2. Create a helper `buildMetadata({ title, description, path, image, noIndex })` in `lib/seo.ts` that sets:
     ```ts
     alternates: { canonical: path }
     ```
     (Next.js resolves relative `path` against `metadataBase` into a full `<link rel="canonical" href="https://..." />`).
  3. Ensure `/collections/[slug]` always sets canonical to `/collections/${meta.slug}` (so an unknown slug falling back to `all` points its canonical to `/collections/all`).
- **Verification:** Check `<link rel="canonical" ...>` in `<head>` across homepage, product pages, collection pages, and static pages.

---

## 5. Add Unique Meta Titles
- **Status:** Only global title exists in `app/layout.tsx`
- **Priority:** High (Must-Have)
- **Target Files:** `app/layout.tsx`, every `app/**/page.tsx`
- **How to Implement:**
  1. In `app/layout.tsx`, configure a title template:
     ```ts
     title: {
       default: 'Scentigrade° — Modern Arabian Perfumery & Extrait de Parfum',
       template: '%s | Scentigrade°',
     }
     ```
  2. Add page-specific titles (50–60 characters, keyword-first):
     - `/products/[slug]` (`generateMetadata`): `${product.name} — ${product.category} (${product.size})`
     - `/collections/[slug]` (`generateMetadata`): `${meta.title} — Luxury Arabian Fragrances`
     - `/about`: `About Scentigrade° — Modern Arabian Perfumery`
     - `/store-locator`: `Store Locator — Flagship Boutiques & Stockists`
     - `/spot-a-fake`: `Verify Your Fragrance — Authenticity & Batch Check`
     - `/track-order`: `Track My Order — Shipment Status`
     - `/contact`: `Contact Concierge — Client Care`
     - `/shipping-policy`, `/return-policy`, `/privacy-policy`, `/terms-of-service`: Clear descriptive titles.
- **Verification:** Confirm every route renders a distinct `<title>` tag with `| Scentigrade°` suffix.

---

## 6. Add Unique Meta Descriptions
- **Status:** Only global description exists in `app/layout.tsx`
- **Priority:** High (Must-Have)
- **Target Files:** `app/layout.tsx`, every `app/**/page.tsx`
- **How to Implement:**
  1. Keep each description between **135–160 characters**, natural, compelling, and specific to the page:
     - `/products/[slug]`: `${product.strapline} ${product.size} Extrait de Parfum featuring ${product.top[0]}, ${product.heart[0]} & ${product.base[0]}. Shop authentic Scentigrade°.`
     - `/collections/[slug]`: `${meta.description} Shop authentic Scentigrade° extraits with complimentary delivery over $120.`
     - All static & policy pages: unique 1-sentence summaries.
- **Verification:** Inspect `<meta name="description" content="...">` on every route; confirm no duplicates and no empty descriptions.

---

## 7. Use One `<h1>` Per Page
- **Status:** Mostly compliant; audit required
- **Priority:** Medium-High
- **Target Files:** `components/CampaignMotion.tsx`, `components/ProductDetail.tsx`, `components/CollectionPage.tsx`, `components/StorePages.tsx`, `components/PolicyPages.tsx`, `components/AuthPages.tsx`
- **How to Implement:**
  1. Audit every route to verify `document.querySelectorAll('h1').length === 1`:
     - Homepage (`/`): Confirm `FragranceTitle` in `CampaignPlayer` renders the sole `<h1>` (not the header `.logo`, which is already an `<a>`).
     - Product page (`/products/[slug]`): Sole `<h1>` is `{p.name}` in `ProductDetail.tsx`.
     - Collection, Auth, Store, and Policy pages: Sole `<h1>` is the main page header title.
  2. Never use `<h1>` for navbar logos, modal headers, or decorative banners.
- **Verification:** Run a quick DOM check or grep for `<h1` across `components/` and `app/` to ensure 1 `<h1>` per rendered page.

---

## 8. Fix Header Hierarchy (`h1` → `h2` → `h3`)
- **Status:** Minor gaps to audit
- **Priority:** Medium
- **Target Files:** `components/House.tsx`, `components/Storefront.tsx`, `components/ProductDetail.tsx`, `components/StorePages.tsx`, `components/AuthPages.tsx`
- **How to Implement:**
  1. Ensure no heading level is skipped (e.g., jumping from `<h1>` straight to `<h3>` without an `<h2>`):
     - In `House.tsx` footer, `.footer-heading` currently uses `<h3>` — change to `<h2>` (styled identically with `.footer-heading`) so footer sections sit cleanly under the page `<h1>`.
     - In `StorePages.tsx` (`StoreLocatorPage`, `AboutPage`, `SpotAFakePage`) and `AuthPages.tsx` (`AccountPage`), ensure card titles use `<h2>` when there is no intermediate `<h2>` section heading above them, or wrap groups in a visually hidden `<h2 className="sr-only">`.
  2. Keep visual appearance identical by styling via class names rather than tag size defaults.
- **Verification:** Inspect heading outline on every page (`h1` → `h2` → `h3` with no skipped levels).

---

## 9. Add Descriptive Alt Text
- **Status:** Mostly compliant; small gaps to polish
- **Priority:** Medium
- **Target Files:** `components/House.tsx`, `components/Discovery.tsx`, `components/ProductDetail.tsx`, `components/ProductGallery.tsx`, `components/PerfumeCarousel.tsx`, `components/CollectionPage.tsx`, `components/StorePages.tsx`
- **How to Implement:**
  1. Audit every `<img` tag across `components/`:
     - **Informative images** (product bottles, editorial photos): Include product name + context (e.g., `alt={`${p.name} ${p.size} Extrait de Parfum bottle`}`).
     - **Purely decorative thumbnails** (e.g., bag row icon, campaign selector button thumbnail where text label is immediately adjacent): Keep `alt=""` with `aria-hidden="true"` so screen readers don't repeat text redundantly.
- **Verification:** Search all `<img` tags in `components/` and verify every single one has an intentional `alt` attribute.

---

## 10. Add Schema Markup (JSON-LD)
- **Status:** Missing
- **Priority:** High (Must-Have for E-Commerce)
- **Target Files:** `lib/schema.ts` (new), `app/layout.tsx`, `app/products/[slug]/page.tsx`, `app/collections/[slug]/page.tsx`, `app/store-locator/page.tsx`
- **How to Implement:**
  1. Create `lib/schema.ts` with typed JSON-LD builders and a small `<JsonLd data={...} />` component (`<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />`).
  2. **Global (`app/layout.tsx`):**
     - `Organization` schema (`name`, `url`, `logo`, `sameAs` social links, `contactPoint` email/phone).
     - `WebSite` schema (`name`, `url`, `potentialAction` SearchAction pointing to `/collections/all?q={search_term_string}`).
  3. **Product Pages (`app/products/[slug]/page.tsx`):**
     - `Product` schema with:
       - `name`, `description`, `sku: product.id`, `image: `${SITE_URL}${product.image}``
       - `brand: { '@type': 'Brand', name: 'Scentigrade°' }`
       - `category: product.category`
       - `offers: { '@type': 'Offer', url, priceCurrency: 'USD', price: product.price, availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition' }`
  4. **Collection Pages (`app/collections/[slug]/page.tsx`):**
     - `CollectionPage` + `ItemList` listing each product's position, name, and URL.
  5. **Store Locator (`app/store-locator/page.tsx`):**
     - `ItemList` of `Store` / `LocalBusiness` entries with address, opening hours, and telephone.
- **Verification:** Validate rendered JSON-LD with Google Rich Results Test (https://search.google.com/test/rich-results) and Schema.org Validator.

---

## 11. Add Strategic Internal Links
- **Status:** Good baseline; can be strengthened
- **Priority:** Medium-High
- **Target Files:** `components/ProductDetail.tsx`, `components/Storefront.tsx`, `components/StorePages.tsx`
- **How to Implement:**
  1. On `ProductDetail.tsx`: Link the product's category kicker (e.g., `Private Oud`, `Oriental Fragrance`) directly to its matching `/collections/[slug]` page.
  2. On `Storefront.tsx`: Ensure the Atelier and Gifting sections link to `/about`, `/collections/gift-sets`, and `/collections/private-oud` (not just `#collection` hash anchors).
  3. Cross-link policy & trust pages naturally (e.g., `ProductDetail` delivery `<details>` links to `/shipping-policy` and `/return-policy`; `SpotAFakePage` links to `/store-locator` and `/contact`).
- **Verification:** Ensure every public page is reachable within ≤ 3 clicks from the homepage.

---

## 12. Fix Broken Links
- **Status:** Clean after recent routing update; automate verification
- **Priority:** High
- **Target Files:** All `components/*.tsx` and `app/**/page.tsx`
- **How to Implement:**
  1. Audit every `href="..."` across `components/` and `app/`:
     - Confirm all internal routes resolve to a valid `app/**/page.tsx` AND `src/App.tsx` route.
     - Replace placeholder social URLs (`https://www.facebook.com`, etc.) in `components/House.tsx` with the real Scentigrade° social handles once created.
     - Ensure external links include `rel="noopener noreferrer"` alongside `target="_blank"`.
  2. Add a quick verification script (`scripts/check-links.mjs` or curl crawl against local build) that tests every URL in `/sitemap.xml` and asserts HTTP `200`.
- **Verification:** 0 `404` or `500` responses across all internal links.

---

## 13. Compress & Optimize Images
- **Status:** Needs optimization (`campaign-*.png` files are uncompressed PNGs)
- **Priority:** High (Directly improves LCP & mobile speed)
- **Target Files:** `public/assets/campaign-*.png`, `components/Discovery.tsx`, `components/CampaignMotion.tsx`, `components/ProductGallery.tsx`, `next.config.mjs`
- **How to Implement:**
  1. Inspect file sizes of `public/assets/campaign-hero.png`, `campaign-oud.png`, `campaign-atelier.png`, and `campaign-gifting.png`.
  2. Convert/compress photographic PNGs into **WebP** (quality 80–85) and/or **AVIF**, or switch `<img>` tags in Next.js components to `next/image` (with `sizes` attribute and `priority` on the above-the-fold hero image).
     - *Note:* If maintaining Vite `src/App.tsx` compatibility, converting the assets in `public/assets/` to compressed `.webp` (keeping `.png` fallback or updating references to `.webp`) works in **both** Next.js and Vite without needing Next-only image loaders!
  3. Keep vector bottle illustrations (`public/assets/*.svg`) as optimized SVGs (optionally minify with SVGO).
  4. Add explicit `width` and `height` (or CSS `aspect-ratio`) on all images to prevent layout shift (CLS).
- **Verification:** Every photographic image under ~150–250 KB; Lighthouse "Serve images in next-gen formats" and "Properly size images" pass.

---

## 14. Improve Core Web Vitals (LCP, INP, CLS)
- **Status:** Good baseline; targeted improvements needed
- **Priority:** High
- **Target Files:** `app/layout.tsx`, `components/Discovery.tsx`, `app/palette.css`, `app/globals.css`
- **How to Implement:**
  1. **LCP (Largest Contentful Paint < 2.5s):**
     - Compress hero images (#13) and keep `fetchPriority="high"` on the active hero image.
     - Preload the primary hero image in `app/layout.tsx` if needed.
     - Ensure fonts use `font-display: swap` (check `designplan/variables.css` / `@font-face` rules).
  2. **CLS (Cumulative Layout Shift < 0.1):**
     - Ensure `.bottle`, `.hero`, `.gallery-frame`, and `.story img` have fixed/aspect-ratio heights so images never jump when loading.
     - Avoid injecting banners or layout shifts after hydration (`useAuth` / `useWishlist` badges must not shift navbar width — already positioned with `position: absolute`).
  3. **INP (Interaction to Next Paint < 200ms):**
     - Keep Framer Motion animations GPU-composited (`transform`, `opacity` only; avoid animating `height`/`top`/`left` on large containers).
     - Avoid heavy synchronous `localStorage` reads inside render (already inside `useEffect`).
- **Verification:** Run Lighthouse (Mobile + Desktop) against a production build (`npm run build && npm run start`) and target **90+ Performance, 95+ SEO, 95+ Accessibility, 95+ Best Practices**.

---

## 15. Fix & Verify Mobile Responsiveness
- **Status:** Responsive rules implemented; verify across all viewports
- **Priority:** High
- **Target Files:** `app/palette.css`, `app/globals.css`, `app/campaign.css`
- **How to Implement:**
  1. Test every single page at **360px, 390px, 430px, 768px, 1024px, and 1440px**:
     - Header: Hamburger menu appears at `<= 1020px`; desktop inline nav + mega-menu appears at `> 1020px`.
     - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
     - Tap targets at least `44×44px` on mobile (header buttons, wishlist hearts, quantity picker, form inputs).
     - `policy-table` on `/shipping-policy` wraps cleanly or scrolls inside a `.table-wrap` container on narrow phones.
     - Input font-size `>= 16px` on mobile to prevent iOS Safari auto-zoom on focus.
- **Verification:** Chrome DevTools responsive audit + zero horizontal scrollbar on every route.

---

## 16. Enforce HTTPS
- **Status:** Hosting / Infrastructure task (not application code)
- **Priority:** Critical (Must-Have at Launch)
- **How to Implement:**
  1. Deploy on a platform with automatic TLS (Vercel, Cloudflare Pages, Netlify, or Nginx + Let's Encrypt).
  2. Enable **Always Use HTTPS** and permanent **301 redirect** from `http://` → `https://` and from `www.` → apex domain (or vice versa — pick one canonical host and stick to it).
  3. Add `Strict-Transport-Security` (HSTS) header once HTTPS is verified (see item #24).
- **Verification:** `curl -I http://yourdomain.com` returns `301` redirecting to `https://yourdomain.com`.

---

## 17. Clean Up URL Slugs
- **Status:** Already Clean
- **Priority:** Low (Maintenance rule)
- **Current Slugs (All SEO-Friendly):**
  - `/products/velvet-ember`, `/products/neroli-veil`, `/products/moss-after-rain`, `/products/nocturne-oud`
  - `/collections/all`, `/collections/new-arrivals`, `/collections/best-sellers`, `/collections/gift-sets`, `/collections/mens`, `/collections/womens`, `/collections/unisex`, `/collections/private-oud`, etc.
  - `/about`, `/contact`, `/store-locator`, `/track-order`, `/spot-a-fake`, `/wishlist`, `/login`, `/signup`, `/account`
  - `/shipping-policy`, `/return-policy`, `/privacy-policy`, `/terms-of-service`
- **Rule for Future Pages:** Always lowercase, hyphen-separated (`kebab-case`), no query-parameter product IDs, no trailing slashes, no dates in evergreen URLs.

---

## 18. Add `llms.txt`
- **Status:** Missing
- **Priority:** Low-Medium (Quick win, emerging AI-discovery standard)
- **Target File:** `public/llms.txt` (or dynamic route `app/llms.txt/route.ts`)
- **How to Implement:**
  1. Create `app/llms.txt/route.ts` (returning `text/plain; charset=utf-8`) or static `public/llms.txt` containing:
     - `# Scentigrade°` + 2-sentence brand overview (Modern Arabian perfumery, Extrait de Parfum, Private Oud).
     - `## Products`: Markdown list of every product with absolute URL, price, size, category, and key notes.
     - `## Collections`: Markdown list of main collection URLs.
     - `## Customer Care & Policies`: Links to Shipping, Returns, Track Order, Store Locator, Authenticity Verification, and Contact.
- **Verification:** Visit `/llms.txt` and confirm clean, readable Markdown served with `Content-Type: text/plain; charset=utf-8`.

---

## 19. Build a Backlink Strategy
- **Status:** Off-site Marketing / PR (Not code)
- **Priority:** High (Long-term ranking driver)
- **Action Plan:**
  1. **Fragrance Reviewers & Creators:** Send PR discovery kits to Pakistani & international fragrance YouTubers, TikTokers, and Instagram reviewers requesting honest reviews with a link to the specific product page (`/products/nocturne-oud`).
  2. **Perfume Databases & Communities:** Submit Scentigrade° fragrances to Fragrantica, Parfumo, and Basenotes brand directories.
  3. **Editorial & Gift Guides:** Pitch local lifestyle magazines, Eid/Ramadan/wedding gift guides, and luxury blogs.
  4. **Linkable Assets on Your Site:** Your `/spot-a-fake` (Authenticity Guide) and scent-note stories are naturally linkable resources — expand them over time with helpful fragrance education (e.g., Extrait vs EDP longevity guide, Oud layering guide).

---

# Part B — 9 Additional High-Impact E-Commerce Items

---

## 20. Open Graph (`og:*`) & Twitter/X Cards
- **Status:** Missing
- **Priority:** High (Huge for WhatsApp, Instagram, Facebook & X sharing)
- **Target Files:** `lib/seo.ts`, `app/layout.tsx`, `app/products/[slug]/page.tsx`, `app/collections/[slug]/page.tsx`
- **How to Implement:**
  1. Add a default `1200×630` social share image (`public/assets/og-default.jpg` or `campaign-hero.png`).
  2. In `buildMetadata()` (`lib/seo.ts`), populate:
     - `openGraph: { type: 'website', siteName: SITE_NAME, title, description, url, images: [{ url: ogImage, width: 1200, height: 630, alt: title }] }`
     - `twitter: { card: 'summary_large_image', title, description, images: [ogImage] }`
  3. On `/products/[slug]`, pass the product's artwork/image so shared WhatsApp links show the fragrance bottle and description.
- **Verification:** Test URLs in OpenGraph.xyz / Facebook Sharing Debugger / WhatsApp link preview.

---

## 21. Favicon, Apple Touch Icon & Web Manifest
- **Status:** Missing in `app/`
- **Priority:** Medium-High (Displays your brand icon in Google mobile results & browser tabs)
- **Target Files:** `app/icon.svg` (or `app/favicon.ico`), `app/apple-icon.png`, `app/manifest.ts`
- **How to Implement:**
  1. Create a crisp obsidian-and-gold `S°` monogram at `app/icon.svg` (Next.js App Router automatically wires `<link rel="icon">`).
  2. Create `app/manifest.ts` returning `MetadataRoute.Manifest`:
     - `name: 'Scentigrade° — Modern Arabian Perfumery'`
     - `short_name: 'Scentigrade°'`
     - `theme_color: '#0B0B0D'`
     - `background_color: '#0B0B0D'`
     - `display: 'standalone'`
- **Verification:** Check browser tab icon and `/manifest.webmanifest`.

---

## 22. Branded Custom 404 Page (`app/not-found.tsx`)
- **Status:** Missing (currently uses Next.js default white 404)
- **Priority:** Medium-High
- **Target File:** `app/not-found.tsx`
- **How to Implement:**
  1. Create `app/not-found.tsx` wrapped in `<House>` matching Scentigrade°'s obsidian-and-gold theme.
  2. Include a clear `<h1>` ("Page not found"), short copy, and CTA buttons to **Explore All Fragrances** (`/collections/all`), **Best Sellers** (`/collections/best-sellers`), and **Return Home** (`/`).
- **Verification:** Visit `/this-page-does-not-exist` and confirm HTTP `404` status with branded Scentigrade° layout.

---

## 23. Breadcrumb Navigation + `BreadcrumbList` Schema
- **Status:** Missing
- **Priority:** Medium-High
- **Target Files:** `components/Breadcrumbs.tsx` (new), `lib/schema.ts`, `components/ProductDetail.tsx`, `components/CollectionPage.tsx`, `components/StorePages.tsx`
- **How to Implement:**
  1. Create a minimal uppercase mono breadcrumb bar styled in Scentigrade°'s palette (`Home / Private Oud / Nocturne Oud`).
  2. Emit matching `BreadcrumbList` JSON-LD schema alongside it (item positions 1, 2, 3 with absolute URLs).
  3. Place at the top of product pages, collection pages, and informational pages.
- **Verification:** Visible breadcrumb trail in UI + valid `BreadcrumbList` in Rich Results Test.

---

## 24. Security & Static Asset Caching Headers
- **Status:** Not configured
- **Priority:** Medium-High
- **Target File:** `next.config.mjs`
- **How to Implement:**
  1. Add `async headers()` to `next.config.mjs`:
     - Global (`/:path*`):
       - `X-Content-Type-Options: nosniff`
       - `Referrer-Policy: strict-origin-when-cross-origin`
       - `X-Frame-Options: SAMEORIGIN`
       - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
     - Static assets (`/assets/:path*`):
       - `Cache-Control: public, max-age=31536000, immutable`
- **Verification:** Inspect response headers with `curl -I` against a production build.

---

## 25. Accessibility & Semantic Landmarks Audit
- **Status:** Strong baseline; quick polish
- **Priority:** Medium
- **Target Files:** `components/House.tsx`, `app/palette.css`
- **How to Implement:**
  1. Add a `<a className="skip-link" href="#main-content">Skip to content</a>` at the top of `House.tsx` (visible on `:focus`) and `id="main-content"` on `<main>`.
  2. Ensure all interactive icon buttons have `aria-label`, modals trap/return focus cleanly, and text contrast meets WCAG AA (`>= 4.5:1`) on `#0B0B0D` dark surfaces.
- **Verification:** Lighthouse Accessibility score `>= 95`.

---

## 26. Google Search Console, GA4 & Meta Pixel (Post-Launch)
- **Status:** Post-launch setup
- **Priority:** High (Essential for growth & paid ads)
- **How to Implement:**
  1. Verify domain ownership in **Google Search Console** via DNS TXT record and submit `https://yourdomain.com/sitemap.xml`.
  2. Add Google Analytics 4 (`@next/third-parties/google` or `next/script` with `strategy="afterInteractive"`) gated by `NEXT_PUBLIC_GA_ID`.
  3. Add Meta Pixel (for Instagram/Facebook fragrance ad attribution) gated by `NEXT_PUBLIC_META_PIXEL_ID`, tracking `ViewContent`, `AddToCart`, and `Purchase` events.

---

## 27. Product Reviews & `AggregateRating` Schema (Post-Launch)
- **Status:** Future feature once real orders/reviews exist
- **Priority:** High (Major CTR boost in Google Shopping/Search)
- **How to Implement:**
  1. Store verified buyer reviews per product slug (database/CMS).
  2. Render reviews on `ProductDetail.tsx` and attach `aggregateRating` + `review` fields to the `Product` JSON-LD schema in `lib/schema.ts` — **only when real reviews exist** (never fabricate ratings, as Google penalizes fake review schema).

---

## 28. Local SEO & Google Business Profiles (Post-Launch)
- **Status:** Off-site + Store Locator alignment
- **Priority:** Medium-High (For physical boutiques/stockists)
- **How to Implement:**
  1. Create verified **Google Business Profiles** for each physical boutique listed on `/store-locator`.
  2. Keep **NAP** (Name, Address, Phone) 100% identical between Google Business Profile, your `/store-locator` page, and your `LocalBusiness` JSON-LD schema.

---

## Final Verification Checklist (For Human or AI Agent)

After completing Phases 1–5 in code, run through every check below:

1. **TypeScript Check:** `node ./node_modules/typescript/bin/tsc --noEmit` → `0` errors.
2. **Production Build (with `next dev` stopped):** `npm run build` → `0` errors, all routes compiled.
3. **Crawl Endpoints Locally (`npm run start`):**
   - `/sitemap.xml` returns `200` and valid XML.
   - `/robots.txt` returns `200` with `Sitemap:` line.
   - `/llms.txt` returns `200` with Markdown catalog.
   - `/manifest.webmanifest` returns `200`.
   - `/nonexistent-test-route` returns `404` with branded Scentigrade° UI.
   - All product & collection pages return `200` with unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:title`, `og:image`, and valid `<script type="application/ld+json">`.
4. **Lighthouse Audit (Chrome DevTools, Production Build):**
   - Performance `>= 90`
   - Accessibility `>= 95`
   - Best Practices `>= 95`
   - SEO `>= 95`
5. **Rich Results Test:** Paste rendered HTML of `/products/nocturne-oud` into Google Rich Results Test → `Product` and `BreadcrumbList` detected with 0 errors.
