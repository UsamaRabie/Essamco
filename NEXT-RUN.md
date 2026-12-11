# Next run

Pushed: e77dc46, 170a811, 25822f0, bec61fd, f05c7b6 (EN hero mirror), 9089fbd
(branding + footer copy editable), aeeef5f (card text no longer squeezed).

Done and verified:
- Pack shots flattened to one #f7f7f6 backdrop; card and detail image areas match.
- EN home hero mirrored to the AR treatment, scrim retuned. AR untouched.
- SiteContent branding block (logo, logoAlt/Ar, seals[]) and footerSettings links +
  newsletter strings; admin content tab edits and uploads all of it.
- Seals draw at native 50px instead of 64-76px.

Still open:
1. Nav link labels ("Home/Products/About Us/Contact Us", "More", careers/faq/blog)
   are still literals in Navbar.tsx. Last hardcoded strings on the public site.
2. Semi Finished Liquid Concentrate uses PACK.handwash, the one unflattened pack
   (navy gradient backdrop + "Bag" chip). Needs a clean source or an OK to swap.
3. Hairline at the left edge of the image area on some flattened packs (in the file).
4. Admin ProductsTab still has no shortDescription field.
5. Why Choose Us source is 489x660 (ceiling, in README).

Local stack: mongod is already running on 127.0.0.1:27017 with /tmp/mongo-data.
Start API: cd server && API_RATE_LIMIT_MAX=100000 AUTH_RATE_LIMIT_MAX=1000 node index.js
Start web: cd client && node node_modules/next/dist/bin/next start -p 3000
Both must be started with a plain `cmd &` inside one bash call; a subshell `( ... & )`
is treated as detached and kills the call. Use /tmp/run-stack.sh <script.mjs>.
Reseed: cd server && node seed.js. Clear client/.next/cache/images after an image swap.
Capture scripts live in client/ and are gitignored (client/*.mjs).
