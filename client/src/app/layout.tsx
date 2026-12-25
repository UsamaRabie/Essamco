import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { Inter, Cairo } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '../context/LanguageContext';
import { ScrollProgress } from '../components/ScrollProgress';
import { SITE_URL } from '../lib/seo';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-cairo',
});

export const viewport: Viewport = {
  themeColor: '#1f3161',
  width: 'device-width',
  initialScale: 1,
};

/**
 * The document shell. Everything a search engine reads about a particular page -
 * title, description, canonical URL, hreflang and structured data - is decided
 * in app/[lang]/layout.tsx, because only that segment knows the language.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'ESSAMCO',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The language comes from the URL, decided on the server (middleware forwards
  // the path), so an Arabic page is Arabic in the HTML source with JavaScript off.
  const requestHeaders = await headers();
  const pathname = requestHeaders.get('x-pathname') || '/';
  const isArabic = pathname === '/ar' || pathname.startsWith('/ar/');

  return (
    <html
      lang={isArabic ? 'ar' : 'en'}
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`${inter.variable} ${cairo.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-[#fafaf8] text-[#171a1e] antialiased selection:bg-[#1f3161] selection:text-white">
        <LanguageProvider>
          <ScrollProgress />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
