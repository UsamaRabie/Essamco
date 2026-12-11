'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLanguage } from '../../../../context/LanguageContext';
import { Navbar } from '../../../../components/Navbar';
import { ShowcaseFooter } from '../../../../components/ShowcaseFooter';
import { GeneralQuoteModal } from '../../../../components/GeneralQuoteModal';
import { ProductCard } from '../../../../components/ProductCard';
import { Reveal } from '../../../../components/Reveal';
import { fetchProductBySlug, fetchProducts, fetchCategories, fetchSiteContent } from '../../../../lib/api';
import { Category, Product, SiteContent } from '../../../../types';

const BRAND_LOGOS: Record<string, string> = {
  brilliant: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/rymthyi4ab7webrgrc4s.jpg',
  brillant: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/rymthyi4ab7webrgrc4s.jpg',
  savon: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957452/crucn98tkl1dhl1lkgp0.jpg',
  savon_sa: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957452/crucn98tkl1dhl1lkgp0.jpg',
  whiff: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957452/eevypzrq8wok3rnenfj4.jpg',
  power: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/im76pledzvvctx93d5xi.jpg',
  essamco: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957444/npnsojojbdx9vfkkuchg.png',
  'power 3': 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/im76pledzvvctx93d5xi.jpg',
  power3: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/im76pledzvvctx93d5xi.jpg',
  'power-3': 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/im76pledzvvctx93d5xi.jpg',
};

export default function ProductDetailPage() {
  const params = useParams<{ lang: string; slug: string }>();
  const lang = params?.lang === 'en' ? 'en' : 'ar';
  const slug = params?.slug as string;
  const isAr = lang === 'ar';
  const { setLanguage } = useLanguage();

  const [product, setProduct] = useState<Product | null>(null);
  const [all, setAll] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [typeIndex, setTypeIndex] = useState(0);
  const [sizeIndex, setSizeIndex] = useState(0);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    setLanguage(lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [p, prods, cats, content] = await Promise.all([
        fetchProductBySlug(slug),
        fetchProducts(),
        fetchCategories(),
        fetchSiteContent(),
      ]);
      if (!alive) return;
      setProduct(p);
      setAll(prods);
      setCategories(cats);
      if (content) setSiteContent(content);
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [slug]);

  const category = useMemo(
    () => categories.find((c) => c.slug === product?.category) || null,
    [categories, product]
  );

  const related = useMemo(
    () => all.filter((p) => p.slug !== slug && p.category === product?.category).slice(0, 4),
    [all, slug, product]
  );

  const showSpecs = Boolean(siteContent?.productDetail?.showSpecs);
  const showFeatures = Boolean(siteContent?.productDetail?.showFeatures);
  const showPackaging = Boolean(siteContent?.productDetail?.showPackaging);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar onOpenQuote={() => setQuoteOpen(true)} />
        <div className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-24 sm:px-6">
          <div className="h-[420px] animate-pulse rounded-[24px] bg-[#eef3f2]" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar onOpenQuote={() => setQuoteOpen(true)} />
        <div className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-24 text-center sm:px-6">
          <h1 className="text-[24px] font-extrabold">{isAr ? 'المنتج غير موجود' : 'Product not found'}</h1>
          <Link href={`/${lang}/products`} className="mt-4 inline-block rounded-full bg-[#1f3161] px-6 py-3 text-[14px] font-semibold text-white">
            {isAr ? 'كل المنتجات' : 'All products'}
          </Link>
        </div>
      </div>
    );
  }

  const name = isAr ? product.nameAr || product.name : product.name;
  const description = isAr ? product.descriptionAr || product.description : product.description;
  const variants = (isAr ? product.variantsAr || product.variants : product.variants) || [];
  const types = variants.length ? variants : (isAr ? product.featuresAr || product.features : product.features) || [];
  const sizes = product.packSizes || [];
  const sizesAr = product.packSizesAr || [];
  const sizeLabel = (i: number) => (isAr ? sizesAr[i] || sizes[i] : sizes[i]);

// Numeric runs inside an RTL paragraph get reordered by the bidi algorithm, so a
// range like 7.5 - 8.5 renders as 8.5 - 7.5. Each run is wrapped in a bidi
// isolate (U+2066 LRI ... U+2069 PDI) so the digits and the dash keep their own
// left-to-right order while the surrounding Arabic stays right-to-left.
const NUMERIC_RUN = /\d+(?:[.,:]\d+)*(?:\s*[-\u2013]\s*\d+(?:[.,:]\d+)*)?/g;
const isolateNumbers = (value: string) => value.replace(NUMERIC_RUN, (m) => `\u2066${m}\u2069`);

  const specLabelsEn: Record<string, string> = {
    phLevel: 'pH level',
    dilution: 'Dilution',
    color: 'Colour',
    fragrance: 'Fragrance',
    density: 'Density',
  };
  const specLabels: Record<string, string> = {
    phLevel: 'الأس الهيدروجيني',
    dilution: 'التخفيف',
    color: 'اللون',
    fragrance: 'العطر',
    density: 'الكثافة',
  };
  const brandLogo = BRAND_LOGOS[String(product.brand || '').toLowerCase().trim()];
  const categoryName = category ? (isAr ? category.nameAr || category.name : category.name) : '';

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171a1e]">
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />
      <main className="flex-1 pb-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <nav aria-label="breadcrumb" className="mt-4 flex flex-wrap items-center gap-2 rounded-[10px] bg-[#1f3161] px-4 py-2.5 text-[13px] text-white/85">
            <Link href={`/${lang}/products`} className="hover:text-white">{isAr ? 'المنتجات' : 'Products'}</Link>
            {categoryName && (
              <>
                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <Link href={`/${lang}/products?category=${product.category}`} className="hover:text-white">{categoryName}</Link>
              </>
            )}
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="font-semibold text-white">{name}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] lg:gap-10">
            <Reveal>
              {/* The panel is the pack's own frame: it takes the image's aspect ratio and
                  hugs it, so there is no empty box around a small bottle. The pack is never
                  drawn larger than its pixels (sources are 155-322 wide). */}
              <div className="flex justify-center">
                <div className="flex w-fit max-w-full items-center justify-center rounded-[24px] bg-[#f7f7f6] p-6 ring-1 ring-[#e7e8eb]">
                  <img
                    src={product.image}
                    alt={name}
                    className="block h-auto w-auto max-w-full select-none object-contain"
                    style={{ maxWidth: 'min(100%, 340px)' }}
                  />
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <h1 className="text-[26px] font-extrabold leading-tight tracking-[-0.01em] sm:text-[32px]">{name}</h1>
                <p className={`mt-3 text-[14px] leading-relaxed text-[#3c4653] ${expanded ? '' : 'line-clamp-4'}`}>{description}</p>
                {description && description.length > 220 && (
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    className="mt-1 text-[13.5px] font-semibold text-[#1f3161] hover:underline"
                  >
                    {expanded ? (isAr ? 'أقل' : 'Read Less') : isAr ? 'اقرأ المزيد' : 'Read More'}
                  </button>
                )}
              </Reveal>

              {types.length > 0 && (
                <Reveal delay={80}>
                  <h2 className="mt-7 text-[17px] font-bold">{isAr ? 'الأنواع المتوفرة' : 'Available types'}</h2>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {types.slice(0, 5).map((t, i) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTypeIndex(i)}
                        className={`rounded-full px-4 py-2 text-[13px] font-medium transition ${
                          typeIndex === i
                            ? 'bg-[#1f3161] text-white'
                            : 'border border-[#d7dbdf] text-[#3c4653] hover:border-[#1f3161]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </Reveal>
              )}

              {sizes.length > 0 && (
                <Reveal delay={120}>
                  <h2 className="mt-6 text-[17px] font-bold">{isAr ? 'الأحجام المتوفرة' : 'Available Sizes'}</h2>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {sizes.map((s, i) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSizeIndex(i)}
                        className={`rounded-full px-4 py-2 text-[13px] font-medium transition ${
                          sizeIndex === i
                            ? 'bg-[#1f3161] text-white'
                            : 'border border-[#d7dbdf] text-[#3c4653] hover:border-[#1f3161]'
                        }`}
                      >
                        {sizeLabel(i)}
                      </button>
                    ))}
                  </div>
                </Reveal>
              )}

              <Reveal delay={160}>
                <button
                  type="button"
                  onClick={() => setQuoteOpen(true)}
                  className="mt-7 w-full rounded-[10px] bg-[#1f3161] py-3.5 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17264c] hover:shadow-[0_10px_24px_rgba(31,49,97,0.28)]"
                >
                  {isAr ? 'طلب عرض سعر' : 'Request a Quote'}
                </button>
              </Reveal>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-14">
              <h2 className="text-[22px] font-extrabold sm:text-[26px]">{isAr ? 'منتجات ذات صلة' : 'Related Products'}</h2>
              <div className="mt-6 grid min-w-0 grid-cols-2 items-stretch gap-4 sm:gap-5 lg:grid-cols-4">
                {related.map((p, i) => (
                  <Reveal key={p.slug} animate={false} className="min-w-0">
                    <ProductCard product={p} lang={lang} />
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {showFeatures && ((isAr ? product.featuresAr : product.features) || []).length > 0 && (
            <section className="mt-10 rounded-[20px] border border-[#e7e8eb] p-6">
              <h2 className="text-[20px] font-bold">{isAr ? 'المزايا والخصائص' : 'Features'}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {((isAr ? product.featuresAr : product.features) || []).map((f) => (
                  <li key={f} className="flex gap-2 text-[13.5px] text-[#3c4653]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f3161]" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {showPackaging && sizes.length > 0 && (
            <section className="mt-10 rounded-[20px] border border-[#e7e8eb] p-6">
              <h2 className="text-[20px] font-bold">{isAr ? 'أشكال التعبئة' : 'Packaging formats'}</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {sizes.map((s, i) => (
                  <span key={s} className="rounded-full border border-[#d7dbdf] px-4 py-2 text-[13px] text-[#3c4653]">{sizeLabel(i)}</span>
                ))}
              </div>
            </section>
          )}

          {showSpecs && (
            <section className="mt-14 rounded-[20px] border border-[#e7e8eb] p-6">
              <h2 className="text-[20px] font-bold">{isAr ? 'المواصفات' : 'Specifications'}</h2>
              <dl className="mt-4 grid grid-cols-1 gap-3">
                {Object.entries((isAr ? product.specificationsAr : product.specifications) || {}).map(([k, v]) =>
                  v ? (
                    <div key={k} className="flex justify-between gap-4 border-b border-[#f0f1f3] pb-2 text-[13.5px]">
                      <dt className="text-[#8a929a]">{isAr ? specLabels[k] || specLabelsEn[k] || k : specLabelsEn[k] || k}</dt>
                      <dd className="font-medium text-[#171a1e]">{isAr ? isolateNumbers(String(v)) : String(v)}</dd>
                    </div>
                  ) : null
                )}
              </dl>
            </section>
          )}
        </div>
      </main>
      <ShowcaseFooter
        content={siteContent?.footerSettings}
        socialLinks={siteContent?.socialLinks}
        contact={siteContent?.contactInfo}
        onOpenAdmin={() => undefined}
      />
      <GeneralQuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        product={product ? { id: product._id, name: product.name, nameAr: product.nameAr } : null}
      />
    </div>
  );
}
