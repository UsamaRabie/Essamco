'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLanguage } from '../../../context/LanguageContext';
import { Navbar } from '../../../components/Navbar';
import { ShowcaseFooter } from '../../../components/ShowcaseFooter';
import { GeneralQuoteModal } from '../../../components/GeneralQuoteModal';
import { ProductCard } from '../../../components/ProductCard';
import { Reveal } from '../../../components/Reveal';
import { fetchProducts, fetchCategories, fetchSiteContent } from '../../../lib/api';
import { Category, Product, SiteContent } from '../../../types';

const PER_PAGE = 8;

export default function ProductsPage() {
  const params = useParams<{ lang: string }>();
  const lang = params?.lang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';
  const { setLanguage } = useLanguage();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [query, setQuery] = useState('');
  const [categorySlug, setCategorySlug] = useState('');
  const [page, setPage] = useState(1);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    setLanguage(lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    const search = new URLSearchParams(window.location.search);
    setCategorySlug(search.get('category') || '');
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [prods, cats, content] = await Promise.all([fetchProducts(), fetchCategories(), fetchSiteContent()]);
      if (!alive) return;
      setProducts(prods);
      setCategories(cats);
      if (content) setSiteContent(content);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const activeCategory = useMemo(
    () => categories.find((c) => c.slug === categorySlug) || null,
    [categories, categorySlug]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const inCategory = !categorySlug || p.category === categorySlug;
      if (!inCategory) return false;
      if (!q) return true;
      const name = `${p.name} ${p.nameAr || ''}`.toLowerCase();
      return name.includes(q);
    });
  }, [products, categorySlug, query]);

  useEffect(() => {
    setPage(1);
  }, [query, categorySlug]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const heading = activeCategory
    ? isAr
      ? `منتجات ${activeCategory.nameAr || activeCategory.name}`
      : `${activeCategory.name} Products`
    : isAr
    ? 'منتجاتنا'
    : 'Our Products';

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171a1e]">
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />
      <main className="flex-1 pb-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          {activeCategory ? (
            <nav
              aria-label="breadcrumb"
              className="mt-4 flex items-center gap-2 rounded-[10px] bg-[#1f3161] px-4 py-2.5 text-[13px] text-white/85"
            >
              <Link href={`/${lang}/products`} className="hover:text-white">
                {isAr ? 'المنتجات' : 'Products'}
              </Link>
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-semibold text-white">
                {isAr ? activeCategory.nameAr || activeCategory.name : activeCategory.name}
              </span>
            </nav>
          ) : (
            <div className="mt-6 grid min-w-0 gap-4 sm:grid-cols-3">
              {categories.slice(0, 3).map((cat, i) => (
                <Reveal key={cat.slug} delay={i * 80} className="min-w-0">
                  <Link
                    href={`/${lang}/products?category=${cat.slug}`}
                    className="group relative block min-w-0 overflow-hidden rounded-[18px] bg-[#eef3f2]"
                  >
                    <img
                      src={cat.image || 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957454/xvwtijrmhhtlgbgo62nl.jpg'}
                      alt={isAr ? cat.nameAr || cat.name : cat.name}
                      className="h-[170px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/65 to-transparent" />
                    <div className="absolute inset-x-4 bottom-3 flex items-end justify-between">
                      <span className="text-[15px] font-bold text-white">
                        {isAr ? cat.nameAr || cat.name : cat.name}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1f3161] text-white">
                        <svg className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                          <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {activeCategory && (
            <div className="mt-4 overflow-hidden rounded-[20px] bg-[#1f3161] px-6 py-8 text-white sm:px-9 sm:py-10">
              <h1 className="text-[24px] font-extrabold sm:text-[30px]">
                {isAr ? activeCategory.nameAr || activeCategory.name : activeCategory.name}
              </h1>
              <p className="mt-2 max-w-[620px] text-[13.5px] leading-relaxed text-white/75">
                {isAr ? activeCategory.descriptionAr || activeCategory.description : activeCategory.description}
              </p>
            </div>
          )}

          <h1 className={`text-[26px] font-extrabold tracking-[-0.01em] sm:text-[32px] ${activeCategory ? 'mt-9' : 'mt-10'}`}>{heading}</h1>

          <div className="mt-5 flex items-center gap-3 border-b border-[#e7e8eb] pb-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? 'ابحث ...' : 'Search ...'}
              aria-label={isAr ? 'ابحث في المنتجات' : 'Search products'}
              className="w-full bg-transparent text-[15px] text-[#171a1e] placeholder:text-[#9ba0a6] focus:outline-none"
            />
            <svg className="h-5 w-5 shrink-0 text-[#3c4653]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="mt-7 grid min-w-0 grid-cols-2 items-stretch gap-4 sm:gap-5 lg:grid-cols-4">
            {current.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 4) * 60} className="min-w-0">
                <ProductCard product={product} lang={lang} />
              </Reveal>
            ))}
          </div>

          {!current.length && (
            <p className="py-16 text-center text-[14px] text-[#8a929a]">
              {isAr ? 'لا توجد منتجات مطابقة.' : 'No products match that search.'}
            </p>
          )}

          {pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setPage(1)}
                disabled={page === 1}
                aria-label={isAr ? 'الأولى' : 'First'}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#3c4653] transition hover:bg-[#eef3f2] disabled:opacity-35"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m11 17-5-5 5-5M18 17l-5-5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                aria-label={isAr ? 'السابق' : 'Previous'}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#3c4653] transition hover:bg-[#eef3f2] disabled:opacity-35"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              {Array.from({ length: pages }).slice(0, 7).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i + 1)}
                  aria-current={page === i + 1}
                  className={`h-9 w-9 rounded-full text-[13.5px] font-semibold transition ${
                    page === i + 1 ? 'bg-[#1f3161] text-white' : 'text-[#3c4653] hover:bg-[#eef3f2]'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(pages, p + 1))}
                disabled={page === pages}
                aria-label={isAr ? 'التالي' : 'Next'}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#3c4653] transition hover:bg-[#eef3f2] disabled:opacity-35"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button
                type="button"
                onClick={() => setPage(pages)}
                disabled={page === pages}
                aria-label={isAr ? 'الأخيرة' : 'Last'}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#3c4653] transition hover:bg-[#eef3f2] disabled:opacity-35"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m13 7 5 5-5 5M6 7l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          )}
        </div>
      </main>
      <ShowcaseFooter
        content={siteContent?.footerSettings}
        socialLinks={siteContent?.socialLinks}
        contact={siteContent?.contactInfo}
        onOpenAdmin={() => undefined}
      />
      <GeneralQuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
