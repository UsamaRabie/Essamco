import { fetchSiteContent } from './api';

// One shared fetch of the public site content for the pieces that render on every
// page (navbar, quote modal). Short TTL so a dashboard edit shows up on reload
// without hammering the API on every navigation.
let cache: { at: number; value: Promise<any> } | null = null;
const TTL_MS = 20_000;

export function getSiteContentOnce(): Promise<any> {
  const now = Date.now();
  if (!cache || now - cache.at > TTL_MS) {
    cache = { at: now, value: fetchSiteContent().catch(() => null) };
  }
  return cache.value;
}
