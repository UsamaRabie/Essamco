# Next run

## Where things stand
Video: approved and delivered. /downloads/Essamco-demo-1920x1080.mp4, 68.56s, 1920x1080 30fps h264+aac.
Drive file 1aroXtiyn1ZlhDgHctZf6Rr3cTxPhWwWz is now anyone-with-link reader (main asked for it);
folder "Demo Videos" 1K2ILUULltSpJLaVGQZ1sjtcA19yTLGxj. Site work continues below.

Pushed: 53cd871 (bidi), 27ea82c (sector listbox), 5968ee6 (nav labels schema + card),
5ac2e1e (navSettings persisted + loaded by the navbar; inquiry sector stored and shown; quantity column dropped).

## Dashboard audit: DONE (67c68a4)
Every card saves and renders. The one broken card was stats.metrics (dashboard edits metrics[],
the band read flat founded/years/categories) - fixed in ShowcaseStats. hero.image and
quoteForm.nameLabel both pass. See the report to main for the full table.

## Old audit notes (kept for the method)
Proven WORKS (save + read back from the API): footerSettings.tagline, contactInfo.phone,
socialLinks.facebook, seo.metaTitle, quoteForm.nameLabel, contactPage.title.
Proven through the navbar end to end: navSettings.home (set "Home Page", saw it on /en, restored).
Proven end to end: inquiry sector (201, storedSector on the admin list).
STILL UNPROVEN: hero.title, hero.image (the tester flagged this one), about.title, stats.metrics,
institutional.title, privateLabel.title, retail.title, whyChooseUs.title, productDetail.showSpecs,
partnershipCta.title, branding.logoAlt. For each: change it, save, reload, confirm the API returns it,
then load the public page and confirm it renders the new value.

## Local stack after a sandbox restart
mongod binary is gone. Start it with: cd server && node start-mongo.mjs & (mongodb-memory-server,
port 27017, dbPath /tmp/mongo-data). Then SKIP_SEED=0 bash /tmp/run-stack.sh "<script>".
Remove server/start-mongo.mjs and client/audit.mjs from git and gitignore them (they went in with 5ac2e1e).
audit.mjs prints its probe results; capture them with `tee` and print the whole file, the first
probes were lost to a tail/head in my last run.

## Rules
Branch design/figma-restyle, push to main with the vault token, send the hash. Never touch the
client's database, never deploy, never create an Atlas cluster. Do not claim a card is wired until
the site has been seen to change after a save.
