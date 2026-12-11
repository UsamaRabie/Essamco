This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Images

Every image the site serves comes from Cloudinary (cloud `tyxw5abu`, unsigned
upload preset `essamco_unsigned`, asset folder `essamco`). The files under
`public/images` are kept only as the build-time source for the one-time upload
of the defaults; nothing is served from them in a running site.

The Cloudinary account is a dependency of this site. If it is unavailable, or the
preset is rotated, dashboard uploads fail and the images already referenced stop
resolving. The eleven catalogue pack shots are also committed under
`server/seed-assets/pack-shots/` (byte for byte what the `PACK` map in
`server/seed-products.js` points at) so a fresh install can be restored without the
account; upload those, then replace the URLs with the returned `secure_url` values.

An unsigned preset means anyone who knows the cloud name and the preset can
upload into that folder. That is acceptable for an admin-only dashboard and
would not be acceptable on a public form, so do not reuse this preset there.

The hero photographs are the sharpest real crops that exist for this project:
the reference captures are 1280x720 and the facility files in the original repo
were 50 to 110 pixel thumbnails. A 2600 pixel original does not exist anywhere
we can reach. Both hero slots (home hero and the About hero) are editable from
the dashboard, so drop the original photograph in there whenever the client
supplies one and it will be served from Cloudinary at full size.
