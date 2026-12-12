import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Content images are whatever URL the dashboard holds: a Cloudinary asset, a
    // file served by the API, or a link the admin pasted. The optimiser used to be
    // opened to every https host so those would render, which turned
    // /_next/image into a proxy that fetched any address the server could reach.
    // Images are now served as they are stored, so no request to the optimiser can
    // make the server fetch a host of the caller's choosing.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'http', hostname: '127.0.0.1' },
    ],
  },
};

export default nextConfig;
