# Next run

Pushed: e77dc46 (quote form + pack framing), 170a811 (pack shots flattened, card lines),
25822f0 (seam fix, detail regression undone, specs labels, "Our"), bec61fd (pack grid +
detail polish), plus the EN hero mirror commit.

Done and verified:
- Eleven pack shots flattened onto one neutral #f7f7f6 and re-uploaded; URLs in
  seed-products.js PACK, Product.js default, siteContentController fallback.
- Card and detail image areas both bg-[#f7f7f6]; detail pack centred, whole bottle in
  frame, stray brand pill gone, no pale block.
- shortDescription / shortDescriptionAr per product, no clamp or ellipsis.
- specLabelsEn map so specifications read pH level / Dilution / Colour / Fragrance /
  Density instead of camelCase keys.
- Quote modal field labels render from content (nameLabel etc. + Ar), dashboard live.
- EN home hero mirrored to match the AR treatment: technician reads on the left as
  strongly as in Arabic; scrim retuned so copy sits on an opaque-to-transparent wash
  with zero wash before the subject.

Still open:
1. Copy audit: nav/footer logo image, three ISO seals (hardcoded in ShowcaseStats),
   footer column copy, fallback card arrays in private-label / retail / institutional.
   Fix by adding a branding block (logo + seals) to SiteContent and a dashboard editor.
2. Admin ProductsTab has no shortDescription field yet; add it.
3. Why Choose Us image is 489x660 drawn ~565 wide (source ceiling, in README).
4. Final capture set: products-en, detail-en, home-en, home-ar, whyus-en at 1440 plus
   the one-line imperfection note for main.

Local stack: node server/mongo-dev.js; cd server && API_RATE_LIMIT_MAX=100000
AUTH_RATE_LIMIT_MAX=1000 node index.js; cd client && npx next start -p 3000.
Reseed: node /tmp/reseed.js then cd server && node seed.js.
Capture: /tmp/cards2.mjs copied to client/ and run from there (playwright lives in
client/node_modules). Delete the copy before committing.
