import { fetchSiteContent } from './api';

// Kept as the named entry point for the navbar and the quote modal; the sharing and
// the per-page cache live in fetchSiteContent so every caller on a page joins the
// same request.
export function getSiteContentOnce(_key?: string): Promise<any> {
  return fetchSiteContent();
}
