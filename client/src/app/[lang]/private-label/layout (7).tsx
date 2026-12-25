import type { ReactNode } from 'react';

/**
 * The page's title, description, canonical URL and hreflang live in
 * app/[lang]/layout.tsx, next to every other route's, so this segment only
 * wraps the page.
 */
export default function PrivateLabelLayout({ children }: { children: ReactNode }) {
  return children;
}
