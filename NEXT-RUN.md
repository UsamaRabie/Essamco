# Next run

Pushed: ... f05c7b6, 9089fbd, aeeef5f, 4e94a58, 0d3c8ff, 5c70a79 (current head).

## First thing: Option A for the pack cards

Main approved: the pack fills the card height so the base cut falls on the card
edge, never inside the panel. My first attempt (square the crop, keep contain)
made the packs smaller and showed a lighter inner rectangle, so it was reverted.
The correct version:
1. From client/public/images/ref/products/p*.png, crop to the content bbox with a
   small left/right/top margin and NO bottom margin (the pack already runs into
   the source's bottom edge). Do NOT square it.
2. Flatten onto #f7f7f6, save jpg q92, upload via /api/upload, rewire PACK in
   server/seed-products.js and the default in server/models/Product.js.
3. In ProductCard change the img to `object-cover object-bottom` (keep the 180px
   band). Cover fills the band, the pack fills the height, the cut lands on the
   card edge, and no inner rectangle shows because both backgrounds are #f7f7f6.
4. Check at 2x device scale on all eight cards on page one before committing.
Keep the detail page as it is (hugging panel, whole bottle visible).

## Then: the tour footage

Script is written: client/shoot-tour.mjs (gitignored). Five scenes, 1920x1080,
separate webm per scene into /downloads/footage/scene-N.webm. Run it with the
stack up via /tmp/run-stack.sh. Scene 4 edits copy and uploads /tmp/test-upload.png
then shows the public page; reseed afterwards to undo.

Narration: /downloads/ess-narration-3d6cbbc4.wav, 64.56s. Scene boundaries:
S1 0.00-10.88, S2 11.48-25.08, S3 25.68-39.80, S4 40.40-56.96, S5 57.56-64.56,
closing card 64.56-68.56. Cut footage to those starts; do not stretch the audio.
Blocked on: the Doctor-Zone closing card file and the Drive folder for upload.

## Local stack

mongod already runs on 127.0.0.1:27017 (/tmp/mongo-data).
Start API: cd server && API_RATE_LIMIT_MAX=100000 AUTH_RATE_LIMIT_MAX=1000 node index.js
Start web: cd client && node node_modules/next/dist/bin/next start -p 3000
Both with a plain `cmd &` inside one bash call; `( ... & )` is treated as detached
and kills the call. /tmp/run-stack.sh <script.mjs> does the whole cycle.
Reseed: cd server && node seed.js. Upload helper: /tmp/upload-packs.sh.
Capture scripts: client/*.mjs (gitignored).
