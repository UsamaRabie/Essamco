import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { Inter, Cairo } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '../context/LanguageContext';
import { ScrollProgress } from '../components/ScrollProgress';
import { getSiteContentServer, resolveContact } from '../lib/siteContent.server';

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

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.essamco.com.eg';

const DEFAULT_TITLE_AR = 'عصامكو للكيماويات والمنظفات الصناعية | ESSAMCO Egypt';
const DEFAULT_TITLE_EN = 'ESSAMCO | Industrial Detergents & Disinfectants Manufacturer';
const DEFAULT_DESCRIPTION_AR =
  'شركة عصامكو - الشركة المصرية الرائدة في تصنيع المنظفات الصناعية والتجارية، المطهرات الطبية المعتمدة، منظفات باور للسيارات، ومزيلات الشحوم الصناعية بأعلى معايير الجودة العالمية.';

/**
 * Title, description, contact details and structured data all come from the
 * site content record the dashboard edits, so changing the phone, email or
 * address there changes what search engines and link previews see too.
 */
export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContentServer();
  const seo = content?.seo;
  const contact = resolveContact(content);

  const title = seo?.metaTitle || DEFAULT_TITLE_EN;
  const titleAr = seo?.metaTitleAr || DEFAULT_TITLE_AR;
  const description = seo?.metaDescription || DEFAULT_DESCRIPTION_AR;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: titleAr,
      template: '%s | عصامكو مصر',
    },
    description,
    applicationName: 'ESSAMCO',
    keywords: seo?.keywords
      ? seo.keywords.split(',').map((k) => k.trim()).filter(Boolean)
      : ['عصامكو للكيماويات', 'Essamco', 'تصنيع منظفات صناعية مصر', 'مطهرات طبية معتمدة'],
    authors: [{ name: 'مجموعة عصامكو الصناعية', url: baseUrl }],
    creator: 'عصامكو',
    publisher: 'مجموعة عصامكو للكيماويات والمنظفات الصناعية',
    formatDetection: {
      email: true,
      address: true,
      telephone: true,
    },
    alternates: {
      canonical: '/ar',
      languages: {
        'ar-EG': '/ar',
        'en-US': '/en',
      },
    },
    openGraph: {
      title,
      description,
      url: baseUrl,
      siteName: 'عصامكو مصر | ESSAMCO',
      images: [
        {
          url: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957444/npnsojojbdx9vfkkuchg.png',
          width: 699,
          height: 363,
          alt: 'عصامكو للحلول الكيميائية والمنظفات الصناعية',
        },
      ],
      locale: 'ar_EG',
      alternateLocale: ['en_US'],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://res.cloudinary.com/tyxw5abu/image/upload/v1796957444/npnsojojbdx9vfkkuchg.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957444/npnsojojbdx9vfkkuchg.png',
      apple: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957444/npnsojojbdx9vfkkuchg.png',
    },
    other: {
      'contact:phone_number': contact.phone,
      'contact:email': contact.email,
      'contact:street-address': contact.address,
    },
  };
}

function buildJsonLd(contact: { phone: string; email: string; address: string }) {
  const tel = contact.phone.replace(/[^+0-9]/g, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: 'شركة عصامكو للصناعات الكيماوية',
        alternateName: 'Essamco Chemical Group',
        url: baseUrl,
        logo: `${baseUrl}/images/logo-essamco.png`,
        email: contact.email,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: tel,
            email: contact.email,
            contactType: 'sales',
            areaServed: ['EG', 'MENA'],
            availableLanguage: ['Arabic', 'English'],
          },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: contact.address,
          addressCountry: 'EG',
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${baseUrl}/#localbusiness`,
        name: 'مصنع عصامكو ومنافذ التوريد التجاري',
        image: `${baseUrl}/images/logo-essamco.png`,
        telephone: tel,
        email: contact.email,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: contact.address,
          addressCountry: 'EG',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 29.3084,
          longitude: 30.8428,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
            opens: '08:30',
            closes: '17:30',
          },
        ],
      },
    ],
  };
}

/**
 * JSON-LD is built from dashboard-editable content, so it must never be able to
 * close the script tag it lives in. Escape the characters that end an HTML
 * script block, plus the JS line separators, after serializing.
 */
function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getSiteContentServer();
  const jsonLdSchema = buildJsonLd(resolveContact(content));

  // The language comes from the URL, decided on the server (middleware forwards
  // the path), so an Arabic page is Arabic in the HTML source with JavaScript off.
  const requestHeaders = await headers();
  const pathname = requestHeaders.get('x-pathname') || '/';
  const isArabic = pathname === '/ar' || pathname.startsWith('/ar/');
  // The CSP nonce the middleware minted for this response; the JSON-LD block is
  // the one script this app writes itself and it has to carry it.
  const nonce = requestHeaders.get('x-nonce') || undefined;

  return (
    <html
      lang={isArabic ? 'ar' : 'en'}
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`${inter.variable} ${cairo.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#fafaf8] text-[#171a1e] antialiased selection:bg-[#1f3161] selection:text-white">
        <LanguageProvider>
          <ScrollProgress />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
