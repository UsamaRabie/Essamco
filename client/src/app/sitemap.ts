import { MetadataRoute } from 'next';
import { getSiteContentServer } from '../lib/siteContent.server';
import { DEFAULT_DETAILS, LANGS, STATIC_ROUTES, absoluteUrl, languageAlternates, localizedPath } from '../lib/seo';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * The catalogue for the sitemap. Cached for an hour instead of the pages'
 * no-store read, so a crawler asking for the sitemap does not page through the
 * whole API every time, and an unreachable API still leaves the fixed pages.
 */
async function fetchCatalogue(): Promise<{ slug: string }[]> {
  const collected: { slug: string }[] = [];
  try {
    for (let page = 1; page <= 10; page += 1) {
      const res = await fetch(`${API_BASE_URL}/products?page=${page}&limit=100`, { next: { revalidate: 3600 } });
      if (!res.ok) break;
      const json = await res.json();
      const batch = (json.data || []) as { slug?: string }[];
      for (const item of batch) if (item?.slug) collected.push({ slug: item.slug });
      const pages = json.pagination?.pages ?? 1;
      if (batch.length < 100 || page >= pages) break;
    }
  } catch {
    // The sitemap still lists every fixed page when the API is down.
  }
  return collected;
}

/**
 * Every public page in both languages, with the hreflang pair on each entry so
 * Google treats /ar/products and /en/products as one page in two languages.
 * Products, institutional and private label pages are read from the same API and
 * content record the site renders from, so a product the dashboard adds appears
 * here without a code change.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const add = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']) => {
    for (const lang of LANGS) {
      entries.push({
        url: absoluteUrl(localizedPath(lang, path)),
        lastModified,
        changeFrequency,
        priority,
        // Sitemap hreflang links have to be absolute URLs.
        alternates: {
          languages: Object.fromEntries(
            Object.entries(languageAlternates(path)).map(([key, value]) => [key, absoluteUrl(value)])
          ),
        },
      });
    }
  };

  add('/', 1, 'weekly');
  for (const route of STATIC_ROUTES) add(route.path, route.priority, route.changeFrequency);

  const content = await getSiteContentServer();

  for (const product of await fetchCatalogue()) {
    add(`/products/${product.slug}`, 0.7, 'weekly');
  }

  // Institutional and private label detail pages: the dashboard's cards, with the
  // built-in set as a floor so the pages that ship with the site are always listed.
  const sections = [
    { path: '/institutional', cards: content?.institutional?.cards, priority: 0.7 },
    { path: '/private-label', cards: content?.privateLabel?.cards, priority: 0.7 },
  ] as const;

  for (const section of sections) {
    const slugs = new Set<string>();
    for (const card of section.cards || []) if (card?.slug) slugs.add(card.slug);
    const key = section.path === '/institutional' ? 'institutional' : 'private-label';
    for (const slug of Object.keys(DEFAULT_DETAILS[key])) slugs.add(slug);
    for (const slug of slugs) add(`${section.path}/${slug}`, section.priority, 'monthly');
  }

  return entries;
}
