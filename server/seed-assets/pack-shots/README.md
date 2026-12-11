# Pack shots

The eleven catalogue pack photographs as they are served, flattened onto the white
they were photographed on. They are here so a fresh install can be restored without
depending on the Cloudinary account.

`p1.jpg` ... `p11.jpg` match the URLs in `server/seed-products.js` (the `PACK` map)
byte for byte. To restore: upload these to Cloudinary, then replace the `PACK` URLs
with the returned `secure_url` values.

Why flattened: the PNGs extracted from the reference video carried alpha from a
rough luma key, which drew a pale halo around every pack. Flattening onto white
removes it. Three of the packs have the card's background baked into the pixels, so
a transparent cutout is not possible from these files; that needs the client's
original pack shots.
