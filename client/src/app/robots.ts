import { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/seo';

/**
 * Crawlers may read the public site and nothing else: the dashboard and the API
 * stay out, and the sitemap is advertised in the same origin the canonical URLs
 * use, so robots.txt and the pages agree on the site's address.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/', '/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
