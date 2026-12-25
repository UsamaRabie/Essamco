import { permanentRedirect } from 'next/navigation';

/**
 * The site's pages live under /ar and /en. The bare domain sends visitors to the
 * Arabic home page permanently, so search engines record one address instead of
 * a temporary hop they have to re-check.
 */
export default function RootPage() {
  permanentRedirect('/ar');
}
