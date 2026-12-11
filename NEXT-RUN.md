# Next run: About / Contact / Private Label content control

Branch `design/figma-restyle`, clean at 091552e (pushed). Local stack: Mongo 27017
(`node server/mongo-dev.js`, `/tmp/mongo-data`), API 5000 with
`API_RATE_LIMIT_MAX=100000 AUTH_RATE_LIMIT_MAX=1000`, Next 3000 (`npx next start`).
Note: the bash runtime kills detached processes when a call returns, so start the
server and take captures inside the same call.

## Why
About, Contact and Private Label are laid out right but their copy lives in the
page components as constants. The client's rule is that every string and image is
edited from the dashboard. So: content model -> dashboard tab -> page reads it.

## Pattern to follow (already in the repo)
- `server/models/SiteContent.js` — nested objects (`hero`, `stats`, `privateLabel`, ...).
- `client/src/components/admin/tabs/PrivateLabelTab.tsx` — the template for a tab:
  reads `siteContentData.privateLabel`, writes back a copy through `onUpdate`.
- `client/src/app/admin/page.tsx` — import the tab, add a `sidebarItems` entry and an
  `activeTab === '...'` branch (see lines ~1151 for privateLabel).
- `server/seed-demo.js` — seeds the same object so a fresh install is complete.

## Steps
1. About: add `about: { title, titleAr, intro, introAr, vision, visionAr, mission,
   missionAr, principles: [{ title, titleAr, desc, descAr }] }` to the model, seed the
   ten principles currently in `client/src/app/[lang]/about/page.tsx`, build
   `AboutTab`, and make the page read it (no literals left in the page).
2. Contact: same for `contact` page copy (form labels, hours, map caption). Contact
   details themselves already come from `contactInfo`.
3. Private Label: same for its intro/sections (the tab exists; check whether the page
   still hardcodes any string).
4. Re-capture each at 1920 + 390 in EN and AR.

## Then
Packaging, FAQ, Blog, Careers (reconstructed — must be labelled as such in the
report), More menu entries, then the full screenshot set and an animation capture.

## Known deviations to keep in the final report
- Product cards: panel crops, lift+scale hover, no navy panel swap (alpha matting
  leaves a visible rectangle).
- Hero photograph is a 591x590 crop from the reference still, soft when full width.
- `/ar/products/<unknown-slug>` returns 200 (catalogue fetched in the browser).
