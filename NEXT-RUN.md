# Next run

## Delivered
- Demo video: /downloads/Essamco-demo-1920x1080.mp4, 68.56s, 1920x1080, 30fps, h264+aac.
  Drive: file 1aroXtiyn1ZlhDgHctZf6Rr3cTxPhWwWz, folder "Demo Videos" 1K2ILUULltSpJLaVGQZ1sjtcA19yTLGxj
  (usama.rabie.dev@gmail.com, private). Reported to main.
- Raw clips /downloads/footage/scene-1..5.webm (14.88 / 17.40 / 22.84 / 25.52 / 9.60).
  Capture script client/shoot-tour.mjs now takes a comma list of scenes and warms every
  image before the recorded action (warm()/settle()); that is what removed the blank frames.

## Still open on the site
1. Option A pack crop (main approved): crop each pack to its content bbox with small L/R/top
   margin and NO bottom margin, do not square; ProductCard uses object-cover object-bottom on
   the 180px band. Check at 2x device scale on all eight cards before committing.
   Sources /tmp/bg/, upload helper /tmp/upload-packs.sh, current live URLs are the bg4 set.
2. Arabic specification values: per-product Arabic value strings, dashboard-editable, keep the
   numbers, translate only the words ("1:50 hand wash / 1:100 foam lance").
3. Nav link labels still literals in client/src/components/Navbar.tsx (Home/Products/About Us/
   Contact Us, More, careers/faq/blog) - move into SiteContent like the footer.

## Rules
Branch design/figma-restyle, push to main with the vault token, send the hash. Never touch the
client's database, never deploy, never create an Atlas cluster.

## In flight (bg6 pack set, uploaded, NOT wired yet)
Tight bbox crops, no bottom margin, not squared, all on #f7f7f6 (measured edge 247,247,245 on all
eleven). Files /tmp/bg6/p*.jpg, URLs in /tmp/bg6-urls.txt, uploader /tmp/upload6.sh.
Before wiring: fix p5 (source's rounded pale plate still visible around the Brillant bottle - the
"navy card" at 27s came from that source), fix p11 (mouse cursor baked into the source bottom-left),
then point server/seed-products.js at bg6, reseed, capture the products page at deviceScaleFactor 2
and inspect all eight cards.
Framing decision: keep object-contain in ProductCard.tsx. Tight crop + no bottom margin already
makes the pack fill the band with its base on the card edge; object-cover would cut the cap off in a
wide band.

## S3 re-record (after the grid is uniform + Arabic values)
Quote form must fill by label: person name, email, phone, company, then open the Application Sector
dropdown and choose one on camera, then one line in the details box. Start the shot at the top of
the products page (no mid-scroll opening) and hold a beat on the grid.
