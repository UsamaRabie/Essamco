import type { Metadata } from 'next';
import type { ReactNode } from 'react';

/**
 * The dashboard is for the admin only: it is disallowed in robots.txt and marked
 * noindex here as well, so it cannot turn up in search results by any route.
 */
export const metadata: Metadata = {
  title: 'لوحة التحكم | ESSAMCO',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
