# Essamco — state and next steps

Branch `design/figma-restyle`, pushed to main. Latest: `ea22d96`.
Local stack: Mongo 27017 (`node server/mongo-dev.js`, `/tmp/mongo-data`), API 5000
(`cd server && API_RATE_LIMIT_MAX=100000 AUTH_RATE_LIMIT_MAX=1000 node index.js`),
Next 3000 (`npx next start`). The bash runtime kills detached processes when a call
returns, so start the servers and take captures inside the same call.
Seeded admin `admin@essamco.com` / `Essamco@2026`. Capture helper `client/one.mjs`
(`node one.mjs <url> <file> <width> <height>`), downscale before reading.

## Done
- Security block, Home rebuild, products index + detail, variants, product extras
  toggles, seed rewrite (24 products on 12 pack crops), About bound to the dashboard
  with an About tab, tester items 1, 3, 5, 6, 7, 8.

## Next, in order
1. Tester 4: `sizeLabelAr` / packaging Arabic labels on the product detail page,
   model + seed + dashboard editor.
2. Tester 2: seed photography. 24 products on 12 packs means every pack appears
   twice. Either cut more packs from the reference frames (`/tmp/v1`, `/tmp/v2`,
   `/downloads/v1_*.png`, `v2_*.png`) or trim the catalogue to the packs that exist.
3. Contact and Private Label: bind their copy to site content the way About now is
   (`server/models/SiteContent.js` `about` block, `AboutTab.tsx`,
   `controllers/siteContentController.js` `about` branch, `seed-demo.js`).
4. Reconstructed pages: Packaging, FAQ, Blog, Careers (labelled as reconstructed in
   the report), plus the More menu entries. The tester already hit /en/faq, /en/blog,
   /en/careers as 404s.
5. Full screenshot set 1920 + 390, EN + AR, plus an animation capture.

## Known deviations to keep in the final report
- Product cards: panel crops, lift+scale hover, no navy panel swap.
- Hero photograph is a 591x590 crop from the reference still, soft at full width.
- `/ar/products/<unknown-slug>` returns 200 (catalogue fetched in the browser).
- Home Care retail tile is a weak crop; worth re-cutting from a frame.
