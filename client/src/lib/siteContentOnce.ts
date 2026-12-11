import { fetchSiteContent } from './api';

// One shared fetch of the public site content for the pieces that render on every
// page (navbar, quote modal). No caching across navigations: an admin saves a label
// and expects to see it on the very next click, so each navigation refetches. Two
// components on the same render still share the single in-flight request.
let cache: { at: number; value: Promise<any> } | null = null;
const TTL_MS = 0;

export function getSiteContentOnce(): Promise<any> {
  const now = Date.now();
  if (!cache || now - cache.at > TTL_MS) {
    cache = { at: now, value: fetchSiteContent().catch(() => null) };
  }
  return cache.value;
}
