'use client';

import React, { useRef, useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { SiteContent, ShowcaseCard, Product } from '../types';

interface ShowcaseRetailProps {
  content?: SiteContent['retail'];
  products?: Product[];
  onExploreProducts?: () => void;
  onOpenQuote?: () => void;
}

export const ShowcaseRetail: React.FC<ShowcaseRetailProps> = ({ content, products }) => {
  const { language } = useLanguage();
  const router = useRouter();
  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const title = isAr
    ? content?.titleAr || 'منتجات التجزئة'
    : content?.title || 'Retail Products';

  const subtitle = isAr
    ? content?.subtitleAr || 'فئات يومية للمنزل، والغسيل، والأسطح، وغيرها.'
    : content?.subtitle || 'Everyday categories for home, laundry, surfaces and more.';

  const btnText = isAr
    ? content?.btnTextAr || 'استعرض منتجاتنا'
    : content?.btnText || 'Explore Our Products';

  const cards: ShowcaseCard[] = useMemo(() => {
    if (content?.cards && content.cards.length > 0) return content.cards;
    if (products && products.length > 0) {
      return products.map((p) => ({
        id: p._id,
        slug: p.slug,
        title: p.name,
        titleAr: p.nameAr,
        shortDescription: p.description ? p.description.slice(0, 120) + '...' : '',
        shortDescriptionAr: p.descriptionAr ? p.descriptionAr.slice(0, 120) + '...' : '',
        image: p.image || '/images/products/disinfectant-jerrycan.jpg',
        badge: p.isFeatured ? 'Featured' : 'In Stock',
        badgeAr: p.isFeatured ? 'منتج مميز' : 'متوفر بالمخزون',
      }));
    }
    return [];
  }, [content?.cards, products]);

  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    const step = card ? card.offsetWidth + 20 : 300;
    setActiveIndex(Math.round(el.scrollLeft / step));
  };

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    const step = card ? card.offsetWidth + 20 : 300;
    el.scrollTo({ left: index * step, behavior: 'smooth' });
  };

  const handleProductClick = (slug: string) => {
    router.push(`/${language}/products/${slug}`);
  };

  const handleExplore = () => {
    router.push(`/${language}/products`);
  };

  return (
    <section id="retail" className="section-tint py-12 sm:py-14 overflow-hidden">
      <div className="section-shell">
        <div className="section-inner">
          <div className="text-start">
            <h2 className="section-title">{title}</h2>
            <p className="section-sub">{subtitle}</p>
          </div>
        </div>
      </div>

      {cards.length === 0 ? (
        <div className="py-10 text-center text-[#9ba0a6] text-sm">
          {isAr ? 'لا توجد منتجات لعرضها بعد.' : 'No products to show yet.'}
        </div>
      ) : (
        <div
          ref={trackRef}
          onScroll={handleScroll}
          dir={isAr ? 'rtl' : 'ltr'}
          className="mt-7 flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar section-shell pb-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {cards.map((card, idx) => {
            const cardTitle = isAr && card.titleAr ? card.titleAr : card.title;
            const cardSlug = card.slug || `product-${idx}`;
            return (
              <button
                key={`${cardSlug}-${idx}`}
                data-card
                type="button"
                onClick={() => handleProductClick(cardSlug)}
                className="group relative shrink-0 snap-start w-[260px] sm:w-[300px] h-[170px] sm:h-[180px] rounded-[20px] overflow-hidden bg-[#dfe7ea] text-start"
              >
                <Image
                  src={card.image}
                  alt={cardTitle}
                  fill
                  sizes="300px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/70 via-black/30 to-transparent pt-12 pb-4 px-4">
                  <span className="line-clamp-2 text-[15px] font-semibold leading-snug text-white">
                    {cardTitle}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1f3161] text-white shadow-sm">
                    <ArrowIcon className="w-4 h-4" strokeWidth={2} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {cards.length > 1 && (
        <div dir="ltr" className="mt-6 flex items-center justify-center gap-2">
          {cards.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to item ${i + 1}`}
              onClick={() => scrollToIndex(i)}
              className={`rounded-full transition-all duration-300 ${
                i === activeIndex ? 'w-9 h-3 bg-[#1f3161]' : 'w-3 h-3 bg-[#c9cdd2] hover:bg-[#9ba0a6]'
              }`}
            />
          ))}
        </div>
      )}

      <div className="section-shell mt-8">
        <div className="section-inner flex justify-center">
          <button type="button" onClick={handleExplore} className="btn-navy h-12 w-full sm:w-[380px] text-sm">
            {btnText}
          </button>
        </div>
      </div>
    </section>
  );
};
