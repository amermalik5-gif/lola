# Loaloah — corporate website

Bilingual (Arabic default, English) website for **Loaloah Industries · اللؤلؤة للصناعة**.
Static site built with [Astro](https://astro.build), with GSAP + Lenis for motion.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

## Routes

| Arabic (default) | English | Page |
| --- | --- | --- |
| `/` | `/en/` | Home |
| `/about/` | `/en/about/` | About |
| `/products/` | `/en/products/` | Products (filter by `?c=basin\|shower\|kitchen\|accessories\|soon`) |
| `/products/<slug>/` | `/en/products/<slug>/` | Product detail |
| `/quality/` | `/en/quality/` | Quality & certification |
| `/downloads/` | `/en/downloads/` | Catalogue, guides, datasheets (only built once a file exists) |
| `/catalog/` | `/en/catalog/` | Product catalogue PDF; **not in the navigation**, share the link directly |
| `/contact/` | `/en/contact/` | Contact form, WhatsApp, map |

Every page has `hreflang` alternates, per-language titles and descriptions, Open Graph tags,
and JSON-LD (Organization everywhere, Product + BreadcrumbList on product pages).
`sitemap-index.xml` and `robots.txt` are generated at build.

## Editing content — no code needed

All text lives in `content/`:

| File | What's in it |
| --- | --- |
| `content/ar.json` / `content/en.json` | Every string on the site, per language |
| `content/products.json` | The product range (one entry per product) |
| `content/site.json` | Phone, WhatsApp, email, address, map, social links, form settings, catalogue file, feature flags |
| `content/certifications.json` | Certificates and licenses (Saudi Made, ISO, SASO, GCC export, CR, industrial license, civil defense) |

### Certificates and licenses

Every item starts with `"published": false` and stays invisible. When the client sends a file:
put it in `public/certificates/`, set `image` (a JPG/PNG/WebP shown in the gallery and opened in a
lightbox) and/or `file` (a PDF opened in a new tab), then set `"published": true`. The gallery
appears on Home (strip), About and Quality (grid) as soon as one item is published.

### Catalogue page

`content/site.json → catalog.file`, e.g. `"/files/loaloah-catalogue.pdf"` with the PDF in
`public/files/`. Replace the PDF (same name) to update it; the `/catalog` link never changes.
While `file` is empty the page offers to send the catalogue on request instead.

### Feature flags

`content/site.json → features.factorySteps` switches the home page "inside the factory"
manufacturing-steps section (materials → machining → finishing → assembly → testing → packaging).
It is `false` until the client approves the copy; set it to `true` to show it, or delete the
section in `src/pages/[...locale]/index.astro` to drop it for good.

### Products

The range follows **Loaloah Product Catalogue 2026 v3**: names, codes and photos are taken from it.
Each product is one entry in `items` in `content/products.json`:

```json
{
  "slug": "b01-35",
  "code": "B01-35",
  "category": "basin",
  "status": "available",
  "featured": true,
  "name": { "ar": "خلاط مغسلة بذراع مسطّح", "en": "Flat-Lever Basin Mixer" },
  "description": { "ar": "…", "en": "…" },
  "specs": [{ "label": { "ar": "التركيب", "en": "Mounting" }, "value": { "ar": "…", "en": "…" } }],
  "finishes": ["chrome"],
  "images": ["/products/b01-35.webp"],
  "datasheet": { "ar": "", "en": "" }
}
```

- `category` — `basin`, `shower` (bath & shower), `kitchen` or `accessories`.
- `published` — only `true` products appear anywhere on the site. The catalogue's coloured and accessory
  items are kept with `false` until they are ready (the site shows no "coming soon" labels).
- Products offered only in coloured finishes (`matte-black`, `gold`, `rose-gold`) are listed in their own
  "Coloured finishes" section, never mixed with the chrome range.
- `code` — the catalogue code, or `null` where the catalogue has none yet.
- Mixers (basin / shower / kitchen) automatically get the shared specs in `defaults.mixerSpecs`.
- `featured: true` puts the product in the home page carousel.
- **Photos** are named by SKU: `public/products/<sku>.webp` (1000×1100) plus `<sku>-500.webp`
  (500×550, used on phones). Chrome products sit on **white**. To swap in the new shots with the logo
  on the handle, overwrite both files per SKU; no data change is needed. Extra images in `images`
  show as thumbnails.
- **Datasheets:** put PDFs in `public/downloads/` and set e.g. `"ar": "/downloads/B01-35-ar.pdf"`.
  Until a file is set, the site shows "coming soon" with a request link.

Catalogue and installation-guide PDFs are listed under `downloads.groups` in the language files.

## Brand

Follows **Loaloah Brand Identity Guidelines V1.0 (Oct 2026)**.

- **Logo** — `src/components/Logo.astro` and `public/brand/*.svg` use the vector paths
  taken directly from the guideline PDF (not redrawn). Only the primary and white versions are used.
- **Colours** — CSS variables in `src/styles/global.css`: Atlantic Blue `#025497`,
  Azure Blue `#3aa1db`, Midnight Ink `#0b1747`, Solar Gold `#fde719` (accents only).
- **Graphic element** — the logomark petals, enlarged as hairlines (`PetalLines.astro`) and as a
  pattern (`PhotoSlot.astro`), as the guideline allows.
- **Typeface** — the guideline specifies **Expo Arabic**, which needs a web licence. The site
  currently uses IBM Plex Sans Arabic as the fallback. To switch, follow the steps in
  `src/styles/brand-fonts.css`.

## Motion

All motion is in `src/scripts/motion.ts` and switches off for visitors with
"reduce motion" enabled.

- **Hero** — the B04-35 studio photo cut out of its background (`public/hero-mixer.webp`, transparent),
  fading into the blue at the bottom, with a band of light sweeping across the chrome only, a slight turn towards the
  pointer, and a pearl-like drop forming at the spout lip and falling.
- Smooth scrolling (Lenis), headings revealed line by line (whole words, so Arabic letters stay
  joined), technical drawings that draw themselves, a scroll-velocity marquee, a pinned factory
  process, horizontal product travel, counters, magnetic buttons, and native cross-page
  view transitions.

If you swap the hero photo, update the drop position (`.hero__drop` `left`/`top`, as a percentage
of the image) in `src/pages/[...locale]/index.astro` so it sits at the new spout.

## Forms

Set in `content/site.json → form`:

- `"provider": "formspree"` with `"action": "https://formspree.io/f/<id>"` — posts to Formspree
  (works on any host, including Railway).
- `"provider": "formspree"` with an empty `action` — the form validates, then opens WhatsApp with
  the enquiry filled in. This is the current setting, so the form works before Formspree is set up.
- `"provider": "netlify"` — Netlify Forms (only when hosted on Netlify).
Links can pre-fill the form: `/contact/?type=distributor`, `/contact/?product=<slug>`.

## Deploy

**Railway** — `railway.json` is included. New Project → Deploy from GitHub repo → pick this repo,
then Networking → Generate Domain. Railway runs `npm run build`, then `npm start`, which serves
`dist/` on Railway's `$PORT`. Requires Node 22.12+ (set in `package.json → engines`).

**Other hosts** — works on any static host. For Netlify, `netlify.toml` is included (build `npm run build`,
publish `dist`). For Vercel or Cloudflare Pages, use the same build command and output folder
(Netlify Forms only works on Netlify; use Formspree elsewhere).

## Content to confirm before launch

- [ ] Phone, WhatsApp Business number, email, factory address, map link (`content/site.json`)
- [ ] Social media handles (`content/site.json`)
- [ ] Approved Arabic logo: drop it at `public/brand/logo-ar.svg` and the header uses it in place of the
      typed company name
- [ ] Catalogue PDF (`content/site.json → catalog.file`)
- [ ] Certificate and license files (`content/certifications.json`)
- [ ] New product photos with the logo on the back of the handle (overwrite per SKU)
- [ ] Coloured-finish and accessory products: set `published: true` when ready
- [ ] "Inside the factory" steps copy, then `features.factorySteps: true`
- [ ] Cartridge "250,000 cycles": publish only with the lab report
- [ ] Warranty length (the site says "written warranty")
- [ ] Expo Arabic web-font licence
