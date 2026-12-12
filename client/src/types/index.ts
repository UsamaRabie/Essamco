export interface Specifications {
  phLevel: string;
  dilution: string;
  color: string;
  fragrance: string;
  density: string;
}

export interface Product {
  _id?: string;
  name: string;
  nameAr: string;
  slug: string;
  category: string;
  brand: string;
  description: string;
  descriptionAr: string;
  shortDescription?: string;
  shortDescriptionAr?: string;
  features: string[];
  featuresAr: string[];
  specifications: Specifications;
  specificationsAr?: Specifications;
  variants?: string[];
  variantsAr?: string[];
  packSizes: string[];
  packSizesAr?: string[];
  image: string;
  images?: string[];
  isFeatured: boolean;
  inStock: boolean;
}

export interface Category {
  _id?: string;
  name: string;
  nameAr: string;
  slug: string;
  description: string;
  descriptionAr: string;
  icon: string;
  image: string;
  productCount?: number;
  order: number;
}

export interface Brand {
  _id?: string;
  name: string;
  nameAr: string;
  slug: string;
  tagline: string;
  taglineAr: string;
  logo: string;
  description: string;
  descriptionAr: string;
  color: string;
  productCount?: number;
  order: number;
}

export interface InquirySubmission {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  productName?: string;
  productId?: string;
  quantityNeeded?: string;
  sector?: string;
  message: string;
}

export interface InquiryRecord extends InquirySubmission {
  _id: string;
  status: 'pending' | 'contacted' | 'quoted' | 'completed';
  createdAt: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject?: string;
  source?: string;
  message: string;
}

export interface ContactRecord extends ContactSubmission {
  _id: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: string;
}

export interface HeroSlide {
  id?: string;
  badge?: string;
  badgeAr?: string;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  image: string;
  primaryBtnText?: string;
  primaryBtnTextAr?: string;
  primaryBtnLink?: string;
  secondaryBtnText?: string;
  secondaryBtnTextAr?: string;
  secondaryBtnLink?: string;
}

export interface ShowcaseCard {
  id?: string;
  slug?: string;
  title: string;
  titleAr: string;
  shortDescription?: string;
  shortDescriptionAr?: string;
  description?: string;
  descriptionAr?: string;
  image: string;
  images?: string[];
  features?: string[];
  featuresAr?: string[];
  badge?: string;
  badgeAr?: string;
}

export interface FeaturePoint {
  title: string;
  titleAr: string;
  desc: string;
  descAr: string;
}

export interface StatMetric {
  value: string;
  label: string;
  labelAr: string;
}

export interface BrandItem {
  name: string;
  nameAr: string;
  slug?: string;
  /** The Brand collection stores the mark as `logo`; site content uses `image`. */
  logo?: string;
  image?: string;
}

export interface SiteSeo {
  metaTitle: string;
  metaTitleAr: string;
  metaDescription: string;
  metaDescriptionAr: string;
  keywords: string;
  keywordsAr: string;
  ogImage: string;
  canonicalUrl: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
}

export interface AboutPrinciple {
  title: string;
  titleAr: string;
  desc: string;
  descAr: string;
}

export interface AboutContent {
  title: string;
  titleAr: string;
  intro: string;
  introAr: string;
  image: string;
  visionEyebrow: string;
  visionEyebrowAr: string;
  visionTitle: string;
  visionTitleAr: string;
  visionText: string;
  visionTextAr: string;
  missionEyebrow: string;
  missionEyebrowAr: string;
  missionTitle: string;
  missionTitleAr: string;
  missionText: string;
  missionTextAr: string;
  standardsTitle: string;
  standardsTitleAr: string;
  standardsSubtitle: string;
  standardsSubtitleAr: string;
  principlesTitle: string;
  principlesTitleAr: string;
  principlesSubtitle: string;
  principlesSubtitleAr: string;
  principles: AboutPrinciple[];
}

export interface SiteContent {
  _id?: string;
  key: string;
  hero: {
    title: string;
    titleAr: string;
    subtitle: string;
    subtitleAr: string;
    image: string;
    primaryBtnText: string;
    primaryBtnTextAr: string;
    secondaryBtnText: string;
    secondaryBtnTextAr: string;
  };
  heroSlides?: HeroSlide[];
  about?: AboutContent;
  contactPage?: Record<string, string>;
  infoPages?: Array<{
    slug: string;
    title: string;
    titleAr: string;
    intro: string;
    introAr: string;
    image: string;
    sections: Array<{ title: string; titleAr: string; body: string; bodyAr: string }>;
  }>;
  stats: {
    founded: string;
    foundedLabel: string;
    foundedLabelAr: string;
    years: string;
    yearsLabel: string;
    yearsLabelAr: string;
    categories: string;
    categoriesLabel: string;
    categoriesLabelAr: string;
    metrics?: StatMetric[];
  };
  institutional: {
    title: string;
    titleAr: string;
    subtitle: string;
    subtitleAr: string;
    cards: ShowcaseCard[];
  };
  privateLabel: {
    heroEyebrow?: string;
    heroEyebrowAr?: string;
    heroTitle?: string;
    heroTitleAr?: string;
    heroText?: string;
    heroTextAr?: string;
    breadcrumbHome?: string;
    breadcrumbHomeAr?: string;
    breadcrumbCurrent?: string;
    breadcrumbCurrentAr?: string;
    detailsButton?: string;
    detailsButtonAr?: string;
    formSubject?: string;
    formSubjectAr?: string;
    title: string;
    titleAr: string;
    subtitle: string;
    subtitleAr: string;
    cards: ShowcaseCard[];
  };
  retail: {
    title: string;
    titleAr: string;
    subtitle: string;
    subtitleAr: string;
    btnText: string;
    btnTextAr: string;
    cards: ShowcaseCard[];
  };
  whyChooseUs: {
    title: string;
    titleAr: string;
    subtitle: string;
    subtitleAr: string;
    image: string;
    btnText: string;
    btnTextAr: string;
    points: FeaturePoint[];
  };
  brands?: BrandItem[];
  partnershipCta: {
    title: string;
    titleAr: string;
    subtitle: string;
    subtitleAr: string;
    btnText: string;
    btnTextAr: string;
  };
  branding?: {
    logo?: string;
    logoAlt?: string;
    logoAltAr?: string;
    seals?: { image: string; alt?: string; altAr?: string }[];
  };
  navSettings?: {
    home?: string; homeAr?: string;
    products?: string; productsAr?: string;
    about?: string; aboutAr?: string;
    contact?: string; contactAr?: string;
    more?: string; moreAr?: string;
    careers?: string; careersAr?: string;
    faq?: string; faqAr?: string;
    blog?: string; blogAr?: string;
    quote?: string; quoteAr?: string;
  };
  footerSettings: {
    tagline: string;
    taglineAr: string;
    newsletterTitle: string;
    newsletterTitleAr: string;
    newsletterPlaceholder?: string;
    newsletterPlaceholderAr?: string;
    newsletterBtn?: string;
    newsletterBtnAr?: string;
    newsletterDone?: string;
    newsletterDoneAr?: string;
    newsletterError?: string;
    newsletterErrorAr?: string;
    links?: { label: string; labelAr?: string; href: string }[];
    copyright: string;
    copyrightAr: string;
  };
  quoteForm?: {
    badge?: string;
    badgeAr?: string;
    title?: string;
    titleAr?: string;
    subtitle?: string;
    subtitleAr?: string;
    nameLabel?: string;
    nameLabelAr?: string;
    namePlaceholder?: string;
    namePlaceholderAr?: string;
    emailLabel?: string;
    emailLabelAr?: string;
    emailPlaceholder?: string;
    emailPlaceholderAr?: string;
    phoneLabel?: string;
    phoneLabelAr?: string;
    phonePlaceholder?: string;
    phonePlaceholderAr?: string;
    companyLabel?: string;
    companyLabelAr?: string;
    companyPlaceholder?: string;
    companyPlaceholderAr?: string;
    sectorLabel?: string;
    sectorLabelAr?: string;
    sectorPlaceholder?: string;
    sectorPlaceholderAr?: string;
    messageLabel?: string;
    messageLabelAr?: string;
    messagePlaceholder?: string;
    messagePlaceholderAr?: string;
    submit?: string;
    submitAr?: string;
    successTitle?: string;
    successTitleAr?: string;
    successBody?: string;
    successBodyAr?: string;
    successClose?: string;
    successCloseAr?: string;
    errorText?: string;
    errorTextAr?: string;
    sectors?: { value: string; label: string; labelAr?: string }[];
  };
  productDetail?: {
    showSpecs: boolean;
    showFeatures: boolean;
    showPackaging: boolean;
  };
  contactInfo?: ContactInfo;
  socialLinks?: SiteSocialLinks;
  seo?: SiteSeo;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  addressAr: string;
  whatsapp?: string;
  mapEmbedUrl?: string;
}

export interface SiteSocialLinks {
  facebook?: string;
  twitter?: string;
  linkedin?: string;
  instagram?: string;
  whatsapp?: string;
  youtube?: string;
  tiktok?: string;
}

