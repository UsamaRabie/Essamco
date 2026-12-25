import { cache } from 'react';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchProductBySlug } from '../../lib/api';
import { getSiteContentServer, resolveContact } from '../../lib/siteContent.server';
import {
  DEFAULT_DETAILS,
  DEFAULT_OG_IMAGE,
  SITE_URL,
  STATIC_ROUTES,
  absoluteUrl,
  asLang,
  breadcrumbJsonLd,
  faqJsonLd,
  infoPageCopy,
  jsonLdGraph,
  languageAlternates,
  localizedPath,
  organizationJsonLd,
  pageMetadata,
  productJsonLd,
  serializeJsonLd,
  serviceJsonLd,
  splitKeywords,
  websiteJsonLd,
  type Lang,
} from '../../lib/seo';
import type { Product, ShowcaseCard } from '../../types';

const DEFAULT_TITLE = {
  ar: 'عصامكو للكيماويات والمنظفات الصناعية | ESSAMCO Egypt',
  en: 'ESSAMCO | Industrial Detergents & Disinfectants Manufacturer',
} as const;

const DEFAULT_DESCRIPTION = {
  ar: 'شركة عصامكو - الشركة المصرية الرائدة في تصنيع المنظفات الصناعية والتجارية، المطهرات الطبية المعتمدة، منظفات باور للسيارات، ومزيلات الشحوم الصناعية بأعلى معايير الجودة العالمية.',
  en: 'ESSAMCO is an Egyptian manufacturer of ISO-certified industrial detergents, disinfectants, institutional hygiene solutions and private label chemicals since 1997.',
} as const;

const HOME_LABEL = { ar: 'الرئيسية', en: 'Home' } as const;
const SECTION_LABEL = {
  institutional: { ar: 'الحلول المؤسسية', en: 'Institutional Solutions' },
  'private-label': { ar: 'التصنيع للغير', en: 'Private Label' },
} as const;

const LOGO = 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957444/npnsojojbdx9vfkkuchg.png';

/** The path after the language segment: /ar/products/x -> ['products','x']. */
function segmentsAfterLanguage(pathname: string): string[] {
  const clean = pathname.split('?')[0].split('#')[0];
  return clean.split('/').filter(Boolean).slice(1);
}

const getProduct = cache(async (slug: string): Promise<Product | null> => {
  if (!slug) return null;
  return fetchProductBySlug(slug);
});

/** A card from the dashboard's institutional / private label lists, matched by slug. */
function cardForSlug(
  cards: ShowcaseCard[] | undefined,
  section: 'institutional' | 'private-label',
  slug: string
): { title: string; titleAr: string; shortDescription?: string; shortDescriptionAr?: string; image?: string } | null {
  const card = cards?.find((item) => item.slug === slug);
  if (card) {
    return {
      title: card.title,
      titleAr: card.titleAr,
      shortDescription: card.shortDescription,
      shortDescriptionAr: card.shortDescriptionAr,
      image: card.image,
    };
  }
  const fallback = DEFAULT_DETAILS[section][slug];
  if (!fallback) return null;
  return { title: fallback.title.en, titleAr: fallback.title.ar, shortDescription: fallback.description.en, shortDescriptionAr: fallback.description.ar };
}

/**
 * Every page's head is decided here: the language segment plus the rest of the
 * path name the page, and lib/seo turns that into title, description, canonical
 * URL and the Arabic/English hreflang pair. Pages below this layout do not set
 * metadata of their own, so there is one place to change.
 */
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = asLang(rawLang);
  const content = await getSiteContentServer();
  const seo = content?.seo;
  const requestHeaders = await headers();
  const rest = segmentsAfterLanguage(requestHeaders.get('x-pathname') || `/${lang}`);

  const homeTitle = lang === 'ar' ? seo?.metaTitleAr || DEFAULT_TITLE.ar : seo?.metaTitle || DEFAULT_TITLE.en;
  const homeDescription =
    lang === 'ar' ? seo?.metaDescriptionAr || DEFAULT_DESCRIPTION.ar : seo?.metaDescription || DEFAULT_DESCRIPTION.en;
  const keywords = splitKeywords(lang === 'ar' ? seo?.keywordsAr : seo?.keywords);
  const image = seo?.ogImage || DEFAULT_OG_IMAGE;
  const index = seo?.robotsIndex !== false;
  const follow = seo?.robotsFollow !== false;

  const shared: Metadata = {
    metadataBase: new URL(SITE_URL),
    // The home title already carries the brand; pages below add it themselves
    // through pageMetadata, so no title template is layered on top.
    title: homeTitle,
    description: homeDescription,
    applicationName: 'ESSAMCO',
    keywords,
    authors: [{ name: 'مجموعة عصامكو الصناعية', url: SITE_URL }],
    creator: 'عصامكو',
    publisher: 'مجموعة عصامكو للكيماويات والمنظفات الصناعية',
    alternates: {
      canonical: absoluteUrl(`/${lang}`),
      languages: Object.fromEntries(
        Object.entries(languageAlternates('/')).map(([key, value]) => [key, absoluteUrl(value)])
      ),
    },
    openGraph: {
      title: homeTitle,
      description: homeDescription,
      url: absoluteUrl(`/${lang}`),
      siteName: lang === 'ar' ? 'عصامكو مصر | ESSAMCO' : 'ESSAMCO Egypt',
      locale: lang === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: lang === 'ar' ? ['en_US'] : ['ar_EG'],
      images: [{ url: image, alt: homeTitle }],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: homeTitle, description: homeDescription, images: [image] },
    robots: index
      ? {
          index: true,
          follow,
          googleBot: { index: true, follow, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
        }
      : { index: false, follow: false },
    icons: { icon: LOGO, apple: LOGO },
  };

  // Home page: the dashboard's own title, description and share image.
  if (rest.length === 0) return shared;

  // Fixed pages: products, about, institutional, private-label, packaging, contact, careers, faq, blog.
  if (rest.length === 1) {
    const copy = STATIC_ROUTES.find((route) => route.path === `/${rest[0]}`);
    if (copy) {
      const info = infoPageCopy(content, rest[0], lang);
      return {
        ...shared,
        ...pageMetadata({
          lang,
          path: copy.path,
          title: info?.title || copy.title[lang],
          description: info?.description || copy.description[lang],
          image: info?.image || image,
          keywords,
          index,
          follow,
        }),
      };
    }
    return { ...shared, robots: { index: false, follow: false } };
  }

  // Product detail: title, description and share image come from the product itself.
  if (rest.length === 2 && rest[0] === 'products') {
    const product = await getProduct(rest[1]);
    if (!product) {
      return {
        ...shared,
        ...pageMetadata({
          lang,
          path: `/products/${rest[1]}`,
          title: lang === 'ar' ? 'المنتج غير موجود' : 'Product not found',
          description: lang === 'ar' ? 'هذا المنتج غير متوفر في دليل عصامكو.' : 'This product is not part of the ESSAMCO catalogue.',
          index: false,
        }),
      };
    }
    const name = (lang === 'ar' ? product.nameAr || product.name : product.name).trim();
    const description = (
      (lang === 'ar'
        ? product.shortDescriptionAr || product.descriptionAr || product.description
        : product.shortDescription || product.description || product.descriptionAr) || ''
    )
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 300);
    return {
      ...shared,
      ...pageMetadata({
        lang,
        path: `/products/${product.slug}`,
        title: name,
        description: description || homeDescription,
        image: product.image || image,
        keywords,
        index,
        follow,
      }),
    };
  }

  // Institutional and private label detail pages.
  if (rest.length === 2 && (rest[0] === 'institutional' || rest[0] === 'private-label')) {
    const section = rest[0] as 'institutional' | 'private-label';
    const cards = section === 'institutional' ? content?.institutional?.cards : content?.privateLabel?.cards;
    const card = cardForSlug(cards, section, rest[1]);
    if (!card) {
      return {
        ...shared,
        ...pageMetadata({
          lang,
          path: `/${section}/${rest[1]}`,
          title: SECTION_LABEL[section][lang],
          description: DEFAULT_DESCRIPTION[lang],
          index: false,
        }),
      };
    }
    const title = (lang === 'ar' ? card.titleAr || card.title : card.title).trim();
    const description = (
      (lang === 'ar' ? card.shortDescriptionAr || card.shortDescription : card.shortDescription) ||
      (lang === 'ar' ? card.titleAr : card.title)
    )
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 300);
    return {
      ...shared,
      ...pageMetadata({
        lang,
        path: `/${section}/${rest[1]}`,
        title,
        description,
        image: card.image || image,
        keywords,
        index,
        follow,
      }),
    };
  }

  // Anything else is a 404 the layout should not index.
  return { ...shared, ...pageMetadata({ lang, path: `/${rest.join('/')}`, title: DEFAULT_TITLE[lang], description: homeDescription, index: false }) };
}

/**
 * Structured data for the current page. Organization and WebSite are on every
 * page; breadcrumbs on every page below home; Product, Service and FAQPage only
 * where they describe what the page actually shows.
 */
async function buildJsonLd(lang: Lang, nonce: string | undefined) {
  const content = await getSiteContentServer();
  const contact = resolveContact(content);
  const requestHeaders = await headers();
  const rest = segmentsAfterLanguage(requestHeaders.get('x-pathname') || `/${lang}`);

  const nodes: unknown[] = [organizationJsonLd(contact, content?.socialLinks), websiteJsonLd(lang)];

  if (rest.length >= 1) {
    const trail: { name: string; path: string }[] = [{ name: HOME_LABEL[lang], path: '/' }];
    const section = rest[0] as 'institutional' | 'private-label';
    const routeCopy = STATIC_ROUTES.find((route) => route.path === `/${rest[0]}`);

    if (rest[0] === 'institutional' || rest[0] === 'private-label') {
      trail.push({ name: SECTION_LABEL[section][lang], path: `/${rest[0]}` });
    } else if (routeCopy) {
      trail.push({ name: routeCopy.title[lang], path: routeCopy.path });
    }

    if (rest.length === 2 && rest[0] === 'products') {
      const product = await getProduct(rest[1]);
      if (product) {
        const name = (lang === 'ar' ? product.nameAr || product.name : product.name).trim();
        trail.push({ name, path: `/products/${product.slug}` });
        nodes.push(productJsonLd(product, lang));
      }
    }

    if (rest.length === 2 && (rest[0] === 'institutional' || rest[0] === 'private-label')) {
      const cards = rest[0] === 'institutional' ? content?.institutional?.cards : content?.privateLabel?.cards;
      const card = cardForSlug(cards, section, rest[1]);
      if (card) {
        const title = (lang === 'ar' ? card.titleAr || card.title : card.title).trim();
        const description =
          (lang === 'ar' ? card.shortDescriptionAr || card.shortDescription : card.shortDescription) || title;
        trail.push({ name: title, path: `/${rest[0]}/${rest[1]}` });
        nodes.push(serviceJsonLd(lang, title, description, `/${rest[0]}/${rest[1]}`, card.image));
      }
    }

    if (rest.length === 1 && rest[0] === 'faq') {
      const faqPage = content?.infoPages?.find((page) => page.slug === 'faq');
      if (faqPage?.sections?.length) nodes.push(faqJsonLd(lang, faqPage.sections));
    }

    if (trail.length > 1) nodes.push(breadcrumbJsonLd(lang, trail));
  }

  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdGraph(nodes)) }}
    />
  );
}

/**
 * Only English and Arabic exist. Anything else under the language prefix is a
 * real 404 rather than the Arabic home page served with a 200.
 */
export default async function LanguageLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (rawLang !== 'en' && rawLang !== 'ar') notFound();
  const lang = asLang(rawLang);

  const requestHeaders = await headers();
  const nonce = requestHeaders.get('x-nonce') || undefined;
  const structuredData = await buildJsonLd(lang, nonce);

  return (
    <>
      {structuredData}
      {children}
    </>
  );
}
