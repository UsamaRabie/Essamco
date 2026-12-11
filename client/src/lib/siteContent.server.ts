import { cache } from 'react';
import type { SiteContent } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * Site content is stored in MongoDB and edited from the dashboard, so the
 * server-rendered <head> has to read the same record the pages read.
 * Cached per request so metadata and JSON-LD share one fetch.
 */
export const getSiteContentServer = cache(async (): Promise<SiteContent | null> => {
  try {
    const res = await fetch(`${API_BASE_URL}/site-content`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return (json.data || null) as SiteContent | null;
  } catch {
    return null;
  }
});

export const fallbackContact = {
  phone: '+20 100 123 4567',
  email: 'info@essamco.com',
  address: 'New Fayoum City, Fayoum Governorate, Egypt',
  addressAr: 'مدينة الفيوم الجديدة، محافظة الفيوم، مصر',
};

export function resolveContact(content: SiteContent | null) {
  const stored = content?.contactInfo;
  return {
    phone: stored?.phone || fallbackContact.phone,
    email: stored?.email || fallbackContact.email,
    address: stored?.address || fallbackContact.address,
    addressAr: stored?.addressAr || fallbackContact.addressAr,
  };
}
