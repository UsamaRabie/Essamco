'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';
import { Product, SiteContent } from '../types';

interface Props {
  content?: SiteContent['retail'];
  products?: Product[];
  onExploreProducts: () => void;
  onOpenQuote: () => void;
}

const FALLBACK_TILES = [
  { slug: 'home-care', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957454/xvwtijrmhhtlgbgo62nl.jpg', title: 'Home Care', titleAr: 'العناية المنزلية' },
  { slug: 'laundry-care', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957455/sfvmjgn4n5gzutemea5x.jpg', title: 'Laundry Care', titleAr: 'العناية بالغسيل' },
  { slug: 'surface-care', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957456/vejzigdylosxyvqiqhur.jpg', title: 'Surface Care', titleAr: 'العناية بالأسطح' },
  { slug: 'disinfection', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957454/xfdsecsusxjwxkbu7bbh.jpg', title: 'Disinfection & Hygiene', titleAr: 'التطهير والنظافة' },
  { slug: 'soap-noodles', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957455/ktdeaqr1wymxb4lr8dmr.jpg', title: 'Soap Noodles & Semi-Finished', titleAr: 'نودلز الصابون والمنتجات نصف المصنعة' },
  { slug: 'car-care', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957453/xy2u5mxgejtrv2cz7upw.jpg', title: 'Car Care', titleAr: 'العناية بالسيارات' },
];

export function ShowcaseRetail({ content, onOpenQuote }: Props) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const tiles = (content?.cards && content.cards.length ? content.cards : FALLBACK_TILES) as Array<{
    slug?: string;
    image: string;
    title: string;
    titleAr?: string;
  }>;

  useEffect(() => {
    // The slider must open flush on the first tile in both directions.
    const el = trackRef.current;
    if (!el) return;
    const reset = () => {
      el.scrollLeft = 0;
    };
    reset();
    const t = window.setTimeout(reset, 300);
    return () => window.clearTimeout(t);
  }, []);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(Math.abs(el.scrollLeft) < 8);
    setAtEnd(Math.abs(el.scrollLeft) >= max - 8);
  }, []);

  const slide = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(360, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <section id="retail" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[640px]">
              <h2 className="text-[24px] font-extrabold tracking-[-0.01em] text-[#171a1e] sm:text-[32px]">
                {isAr ? content?.titleAr || 'منتجات التجزئة' : content?.title || 'Retail products'}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#3c4653] sm:text-[15px]">
                {isAr ? content?.subtitleAr || '' : content?.subtitle || ''}
              </p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => slide(isAr ? 1 : -1)}
                disabled={isAr ? atEnd : atStart}
                aria-label={isAr ? 'السابق' : 'Previous'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e7e8eb] text-[#1f3161] transition-all duration-300 hover:border-[#1f3161] hover:bg-[#1f3161] hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#1f3161]"
              >
                <svg className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => slide(isAr ? -1 : 1)}
                disabled={isAr ? atStart : atEnd}
                aria-label={isAr ? 'التالي' : 'Next'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e7e8eb] text-[#1f3161] transition-all duration-300 hover:border-[#1f3161] hover:bg-[#1f3161] hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#1f3161]"
              >
                <svg className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal animate={false}>
          <div
            ref={trackRef}
            onScroll={onScroll}
            className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {tiles.map((tile) => (
              <Link
                key={tile.slug || tile.title}
                href={`/${language}/products${tile.slug ? `?category=${tile.slug}` : ''}`}
                className="group relative block w-[calc(50%-8px)] shrink-0 snap-start overflow-hidden rounded-[18px] sm:w-[calc(25%-12px)]"
              >
                <img
                  src={tile.image}
                  alt={isAr ? tile.titleAr || tile.title : tile.title}
                  className="h-[150px] w-full object-cover sm:h-[210px] transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/70 via-[#101828]/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
                  <span className="text-[14.5px] font-bold leading-tight text-white">
                    {isAr ? tile.titleAr || tile.title : tile.title}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1f3161] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <svg className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
