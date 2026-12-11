# Essamco — state and next steps

Branch `design/figma-restyle`, pushed to main. Latest: see `git log -1`.
Local stack: Mongo 27017 (`node server/mongo-dev.js`, `/tmp/mongo-data`), API 5000
(`cd server && API_RATE_LIMIT_MAX=100000 AUTH_RATE_LIMIT_MAX=1000 node index.js`),
Next 3000 (`npx next start`). The bash runtime kills detached processes when a call
returns, so start the servers and take captures inside the same call.
Seeded admin `admin@essamco.com` / `Essamco@2026`. Capture helper `client/one.mjs`,
batch helper `client/batch.mjs` / `batch2.mjs`. Downscale before reading.

## Done (latest)
- a4bcc87: uploads work without Cloudinary (server/uploads + /uploads), ImageField
  dashboard component, About image is a slot, public content images use plain img.
- d7d715a: seed.js products, Arabic admin errors, framed detail pack, hero photo,
  home-care tile, 64-char card descriptions.

## Next
1. Content audit page by page (EN+AR): list every visible string/image with its
   current source; move hardcoded ones into siteContent seeded with today's text.
   Known hardcoded: nav+footer logo, ISO seals (home+About), stats band labels,
   Why Choose Us bullets, CTA banner, footer columns, product-detail labels,
   fallback card arrays in private-label/retail components.
2. Reuse ImageField in every admin image slot (HeroTab, RetailTab,
   PrivateLabelTab, InstitutionalTab, CategoriesTab, ProductCrudModal, BrandModal).
3. Report-8 leftovers: About principles tint -> stronger mint (bg #e6f1ed);
   contact messages share the quote inbox (say so in the admin copy).
4. Deploy: blocked on a Mongo URI; parent deciding (free Atlas cluster vs his URI).

## Done
- Security block, Home rebuild, products index + detail, variants, product extras.
- Seed rewrite: 15 products on the 12 real reference packs, families only.
- Dashboard-bound pages: About (AboutTab), Contact (ContactTab), Private Label
  (PrivateLabelTab + hero fields), Packaging/FAQ/Blog/Careers (PagesTab, shared
  InfoPage component, routes at /[lang]/<slug>).
- Tester items 1, 2, 3, 4, 5, 6, 7, 8 closed.
- Deliverables: `/downloads/Essamco-screenshots.pdf` (44 pages, 11 pages x EN/AR x
  1920/390), `/downloads/essamco-animations.mp4` (14s home scroll).

## If the tester comes back
- Re-run `node server/tests/*` (`npm test` in server) and the security audits.
- Check the new pages for AR/RTL regressions: /ar/packaging, /ar/faq, /ar/blog,
  /ar/careers, and the admin tabs About/Contact/Pages.
- Known open items: hero photo is a soft 591x590 crop; Home Care retail tile is a
  weak crop; /ar/products/<unknown-slug> returns 200 (browser-fetched catalogue).
- Not deployed, database untouched. His repo gets the pushes only.

## Preferences that shaped this
- Every string and image dashboard-editable, both languages; build the control with
  the block rather than retrofitting.
- A pack photograph may serve a family of the same product, never a different one.
  No placeholder art, ever.
- Fix the design's own errors rather than copy them.
