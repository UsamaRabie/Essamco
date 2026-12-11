# Next run

Pushed: e77dc46 (quote form + pack framing), 170a811 (pack shots flattened, card lines).

Done and verified this run:
- Eleven product PNGs flattened onto white and re-uploaded to Cloudinary; URLs in
  seed-products.js PACK, Product.js default, siteContentController fallback.
- Detail panel is full-bleed pack photo on a light surface, hairline ring, brand pill,
  bottle runs off the bottom edge. No halo, no card inside a panel.
- shortDescription / shortDescriptionAr per product (15), ProductCard uses them and no
  longer clamps or ellipsises. Model + client type updated.
- Six 1440x900 captures in /downloads/cards/, zero broken images.

Still open:
1. The crush threshold that kills the halo also softens the very edge of a couple of
   packs (Brillant blue bottle reads slightly faded at the shoulder). A cleaner matte
   needs the client's original pack shots; note it, do not fake it.
2. Why Choose Us image is 489x660 drawn at 1240 (source ceiling, recorded in README).
3. Copy audit still open: nav/footer logo image, ISO seals images (3, hardcoded in
   ShowcaseStats), CTA banner copy check, footer columns, product-detail UI labels
   (Available types / Available Sizes / Related Products), fallback card arrays in
   private-label / retail / institutional components.
4. Admin ProductsTab has no shortDescription field yet; add it so the card line is
   editable from the dashboard like every other string.

Local stack: node server/mongo-dev.js; cd server && API_RATE_LIMIT_MAX=100000
AUTH_RATE_LIMIT_MAX=1000 node index.js; cd client && npx next start -p 3000.
Reseed: node /tmp/reseed.js then cd server && node seed.js.
Capture: /tmp/cards2.mjs copied to client/ and run from there (playwright lives in
client/node_modules). Delete the copy before committing.
