import type { Metadata } from 'next';
import type { Product, SiteContent } from '../types';

/**
 * One place that decides what search engines see.
 *
 * Every page of the site exists twice, once under /ar and once under /en, so a
 * page's address, its canonical URL and its hreflang set are all derived from
 * the same pair (language + path). Route copy lives in the table below so a new
 * page is one entry here rather than metadata scattered over the file tree.
 */

/** The deployed origin. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.essamco.com.eg').replace(/\/+$/, '');

export type Lang = 'ar' | 'en';
export const LANGS: Lang[] = ['ar', 'en'];

export function asLang(value: string | undefined | null): Lang {
  return value === 'en' ? 'en' : 'ar';
}

/** An absolute URL for a path, so canonical and og:url never depend on metadataBase. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

export const DEFAULT_OG_IMAGE =
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957624/zd8l2neultgprpxh8eoh.jpg';

const SITE_NAME = { ar: 'عصامكو مصر | ESSAMCO', en: 'ESSAMCO Egypt' } as const;
const TITLE_SUFFIX = { ar: 'عصامكو مصر', en: 'ESSAMCO Egypt' } as const;

export interface RouteCopy {
  /** The path after the language segment; '/' for the home page. */
  path: string;
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
}

/** Every fixed public page. Dynamic pages (products, institutional, private label) are listed separately. */
export const STATIC_ROUTES: RouteCopy[] = [
  {
    path: '/products',
    title: { ar: 'المنتجات', en: 'Products' },
    description: {
      ar: 'دليل منتجات عصامكو: منظفات صناعية، مطهرات طبية، العناية بالسيارات، المغاسل، ومواد التصنيع للغير مع العبوات والمواصفات.',
      en: 'The ESSAMCO catalogue: industrial detergents, disinfectants, car care, laundry and private label raw materials with pack sizes and specifications.',
    },
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    path: '/about',
    title: { ar: 'من نحن', en: 'About Us' },
    description: {
      ar: 'تعرف على عصامكو: خبرة في تصنيع المنظفات والمطهرات الصناعية منذ 1997، رؤيتنا ورسالتنا ومعايير الجودة التي نعمل بها.',
      en: 'Who we are: ESSAMCO has manufactured industrial detergents and disinfectants since 1997. Our vision, mission and the standards we work to.',
    },
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/institutional',
    title: { ar: 'الحلول المؤسسية', en: 'Institutional Solutions' },
    description: {
      ar: 'توريد بالجملة، تعبئة مخصصة وتوثيق فني للمدارس والمستشفيات والقطاع الصناعي.',
      en: 'Bulk supply, custom packaging and technical documentation for schools, hospitals and industry.',
    },
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/private-label',
    title: { ar: 'التصنيع للغير', en: 'Private Label' },
    description: {
      ar: 'تصنيع كيماويات بعلامتك التجارية: تطوير التركيبات، التعبئة، والحد الأدنى للكميات.',
      en: 'Private label chemical manufacturing: formulation, packaging and flexible minimum order quantities.',
    },
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/packaging',
    title: { ar: 'حلول التعبئة والتغليف', en: 'Packaging Solutions' },
    description: {
      ar: 'تعبئة وتغليف للمنظفات والمطهرات: عبوات بلاستيك، جالونات، براميل وملصقات بعلامتك التجارية.',
      en: 'Packaging for detergents and disinfectants: bottles, jerrycans, drums and branded labels.',
    },
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  {
    path: '/contact',
    title: { ar: 'تواصل معنا', en: 'Contact Us' },
    description: {
      ar: 'تواصل مع فريق عصامكو لطلبات التسعير والتوريد بالجملة والتصنيع للغير.',
      en: 'Talk to the ESSAMCO team about quotations, bulk supply and private label manufacturing.',
    },
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/careers',
    title: { ar: 'الوظائف', en: 'Careers' },
    description: {
      ar: 'فرص عمل في عصامكو: انضم لفريق التصنيع والمبيعات والجودة في مصنعنا بالفيوم.',
      en: 'Job opportunities at ESSAMCO: join our manufacturing, sales and quality teams in Fayoum.',
    },
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  {
    path: '/faq',
    title: { ar: 'الأسئلة الشائعة', en: 'FAQ' },
    description: {
      ar: 'أجوبة عن أكثر الأسئلة تكراراً حول منتجات عصامكو، التوريد بالجملة، التصنيع للغير، الشحن والدفع.',
      en: 'Answers to common questions about ESSAMCO products, bulk supply, private label manufacturing, shipping and payment.',
    },
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  {
    path: '/blog',
    title: { ar: 'المدونة', en: 'Blog' },
    description: {
      ar: 'مقالات عصامكو عن النظافة الصناعية، التطهير، معايير الجودة والاتجاهات في صناعة المنظفات.',
      en: 'ESSAMCO articles on industrial hygiene, disinfection, quality standards and trends in the cleaning chemicals industry.',
    },
    priority: 0.6,
    changeFrequency: 'weekly',
  },
];

/** Sections that own their own detail pages. */
export const DETAIL_SECTIONS = ['institutional', 'private-label'] as const;
export type DetailSection = (typeof DETAIL_SECTIONS)[number];

/** Fallbacks used when the dashboard content or the API cannot be read. */
export const DEFAULT_DETAILS: Record<
  DetailSection,
  Record<string, { title: { ar: string; en: string }; description: { ar: string; en: string } }>
> = {
  institutional: {
    'bulk-contracts': {
      title: { ar: 'عقود التوريد والمبيعات المؤسسية الكبرى', en: 'Bulk Contracts & Institutional Supply' },
      description: {
        ar: 'اتفاقيات توريد بالجملة مجدولة وموثوقة للمستشفيات، الفنادق، المصانع، والمؤسسات الكبرى.',
        en: 'Long-term bulk supply agreements with flexible scheduling for hospitals, hotels and industrial plants.',
      },
    },
    'custom-packaging': {
      title: { ar: 'التعبئة المخصصة والأحجام المختلفة للمنشآت', en: 'Custom Packaging & Volume Sizes' },
      description: {
        ar: 'أحجام وعبوات متعددة تبدأ من عبوات 1 لتر وحتى جراكن 20 لتر، براميل 200 لتر، وخزانات IBC سعة 1000 لتر.',
        en: 'Tailored container formats from 1L retail bottles to 20L canisters, 200L drums and 1000L IBC totes.',
      },
    },
    'safety-sheets': {
      title: { ar: 'صحائف بيانات السلامة (MSDS) وتوثيق الآيزو', en: 'Safety Data Sheets (MSDS) & ISO Certifications' },
      description: {
        ar: 'ملفات فنية كاملة، اعتمادات وزارة الصحة، وصحائف بيانات سلامة المواد المتوافقة مع نظام GHS.',
        en: 'Full technical documentation, MoH registrations and GHS-compliant Material Safety Data Sheets.',
      },
    },
  },
  'private-label': {
    'custom-formulation': {
      title: { ar: 'تطوير وابتكار التركيبات الكيميائية المخصصة', en: 'Custom Chemical Formulation & R&D' },
      description: {
        ar: 'هندسة كيميائية متقدمة، مطابقة العطور، ضبط درجات اللزوجة وتركيز المواد الفعالة بدقة.',
        en: 'Proprietary chemical engineering, fragrance matching, viscosity tuning and active ingredient optimization.',
      },
    },
    'branding-manufacturing': {
      title: { ar: 'علامتك التجارية وهندستنا الصناعية المتطورة', en: 'Your Branding, Our World-Class Manufacturing' },
      description: {
        ar: 'تصنيع كامل بعلامتك التجارية: تعبئة، ملصقات، وتغليف جاهز للرفوف بجودة مصنع معتمد.',
        en: 'Full private label production: filling, labels and shelf-ready packaging made to certified factory standards.',
      },
    },
    'min-order-quantities': {
      title: { ar: 'كميات طلب مرنة لدعم الشركات الناشئة والنمو', en: 'Flexible Minimum Order Quantities (MOQs)' },
      description: {
        ar: 'كميات طلب أولية مرنة تسمح ببدء علامتك التجارية ونموها تدريجياً دون تكدس مخزون.',
        en: 'Flexible starting quantities that let a new brand launch and grow without tying up capital in stock.',
      },
    },
  },
};

/** The hreflang set for a page that exists in both languages. */
export function languageAlternates(path: string): Record<string, string> {
  const suffix = path === '/' ? '' : path;
  return {
    'ar-EG': `/ar${suffix}`,
    'en-US': `/en${suffix}`,
    'x-default': `/ar${suffix}`,
  };
}

export function localizedPath(lang: Lang, path: string): string {
  return `/${lang}${path === '/' ? '' : path}`;
}

export interface PageSeoOptions {
  lang: Lang;
  /** The path after the language segment. */
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  keywords?: string[];
  index?: boolean;
  follow?: boolean;
}

/**
 * Title, description, canonical, hreflang, Open Graph and Twitter card for one
 * page. The title template in the layout adds the site name.
 */
export function pageMetadata({
  lang,
  path,
  title,
  description,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  keywords,
  index = true,
  follow = true,
}: PageSeoOptions): Metadata {
  const url = localizedPath(lang, path);
  const absolute = absoluteUrl(url);
  const fullTitle = `${title} | ${TITLE_SUFFIX[lang]}`;

  return {
    title: fullTitle,
    description,
    ...(keywords && keywords.length ? { keywords } : {}),
    alternates: {
      canonical: absolute,
      languages: Object.fromEntries(
        Object.entries(languageAlternates(path)).map(([key, value]) => [key, absoluteUrl(value)])
      ),
    },
    openGraph: {
      title,
      description,
      url: absolute,
      siteName: SITE_NAME[lang],
      locale: lang === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: lang === 'ar' ? ['en_US'] : ['ar_EG'],
      images: [{ url: image, alt: fullTitle }],
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
    robots: index
      ? {
          index: true,
          follow,
          googleBot: { index: true, follow, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
        }
      : { index: false, follow: false },
  };
}

export function splitKeywords(value: string | undefined | null): string[] | undefined {
  const list = (value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return list.length ? list : undefined;
}

/** Copy for the info pages, preferring what the dashboard holds. */
export function infoPageCopy(
  content: SiteContent | null,
  slug: string,
  lang: Lang
): { title: string; description: string; image?: string } | null {
  const page = content?.infoPages?.find((item) => item.slug === slug);
  const fallback = STATIC_ROUTES.find((route) => route.path === `/${slug}`);
  const title = (lang === 'ar' ? page?.titleAr || page?.title : page?.title)?.trim() || fallback?.title[lang];
  const description =
    (lang === 'ar' ? page?.introAr || page?.intro : page?.intro)?.trim() || fallback?.description[lang];
  if (!title || !description) return null;
  return { title, description, image: page?.image || undefined };
}

/** Structured data: the company, once, on every page. */
export function organizationJsonLd(contact: { phone: string; email: string; address: string; addressAr?: string }, social?: SiteContent['socialLinks']) {
  const tel = contact.phone.replace(/[^+0-9]/g, '');
  const sameAs = [social?.facebook, social?.twitter, social?.linkedin, social?.instagram, social?.youtube, social?.tiktok]
    .filter((link): link is string => Boolean(link && /^https?:\/\//i.test(link)))
    .filter((link) => !/^https?:\/\/(www\.)?(facebook|twitter|linkedin|instagram)\.com\/?$/i.test(link));

  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'شركة عصامكو للصناعات الكيماوية',
    alternateName: 'Essamco Chemical Group',
    url: SITE_URL,
    logo: absoluteUrl('/images/logo-essamco.png'),
    image: DEFAULT_OG_IMAGE,
    email: contact.email,
    telephone: tel,
    foundingDate: '1997',
    description:
      'مصنع مصري للمنظفات الصناعية والمطهرات وحلول النظافة المؤسسية والتصنيع للغير منذ 1997.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address,
      addressCountry: 'EG',
    },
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
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function localBusinessJsonLd(contact: { phone: string; email: string; address: string }) {
  const tel = contact.phone.replace(/[^+0-9]/g, '');
  return {
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: 'مصنع عصامكو ومنافذ التوريد التجاري',
    image: absoluteUrl('/images/logo-essamco.png'),
    telephone: tel,
    email: contact.email,
    url: SITE_URL,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address,
      addressCountry: 'EG',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 29.3084, longitude: 30.8428 },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '08:30',
        closes: '17:30',
      },
    ],
  };
}

export function websiteJsonLd(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: absoluteUrl(`/${lang}`),
    name: SITE_NAME[lang],
    inLanguage: lang === 'ar' ? 'ar-EG' : 'en-US',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

/** Breadcrumbs for a page below the home page. */
export function breadcrumbJsonLd(lang: Lang, trail: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(localizedPath(lang, trail[trail.length - 1].path))}#breadcrumb`,
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localizedPath(lang, item.path)),
    })),
  };
}

export function productJsonLd(product: Product, lang: Lang) {
  const name = (lang === 'ar' ? product.nameAr || product.name : product.name).trim();
  const description = (
    (lang === 'ar' ? product.shortDescriptionAr || product.descriptionAr : product.shortDescription || product.description) || ''
  )
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 500);
  const images = [product.image, ...(product.images || [])].filter(Boolean).slice(0, 6);
  const url = absoluteUrl(localizedPath(lang, `/products/${product.slug}`));

  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name,
    description: description || undefined,
    image: images,
    url,
    sku: product.slug,
    category: product.category || undefined,
    brand: product.brand ? { '@type': 'Brand', name: product.brand } : undefined,
    manufacturer: { '@id': `${SITE_URL}/#organization` },
    offers: {
      '@type': 'Offer',
      url,
      availability: product.inStock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      priceCurrency: 'EGP',
      seller: { '@id': `${SITE_URL}/#organization` },
    },
  };
}

export function serviceJsonLd(lang: Lang, title: string, description: string, path: string, image?: string) {
  const url = absoluteUrl(localizedPath(lang, path));
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: title,
    description: description.replace(/\s+/g, ' ').trim().slice(0, 500),
    url,
    ...(image ? { image } : {}),
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: ['EG', 'MENA'],
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: url,
    },
  };
}

export function faqJsonLd(lang: Lang, sections: { title: string; titleAr: string; body: string; bodyAr: string }[]) {
  const entries = sections
    .map((section) => {
      const question = (lang === 'ar' ? section.titleAr || section.title : section.title).trim();
      const answer = (lang === 'ar' ? section.bodyAr || section.body : section.body).replace(/\s+/g, ' ').trim();
      return question && answer ? { question, answer } : null;
    })
    .filter((entry): entry is { question: string; answer: string } => Boolean(entry));

  if (!entries.length) return null;

  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(localizedPath(lang, '/faq'))}#faq`,
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.answer },
    })),
  };
}

/** Wrap nodes into one @graph document. */
export function jsonLdGraph(nodes: unknown[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean),
  };
}

/**
 * JSON-LD lives in a <script> tag, so it must never be able to close that tag.
 * Escape the characters that end an HTML script block after serializing.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
