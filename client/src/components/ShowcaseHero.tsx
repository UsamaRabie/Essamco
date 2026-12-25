'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HeroSlide, SiteContent } from '../types';

interface ShowcaseHeroProps {
  content?: SiteContent['hero'];
  slides?: HeroSlide[];
  onOpenQuote: () => void;
  onExploreProducts: () => void;
}

const AUTOPLAY_MS = 6500;

export function ShowcaseHero({ content, slides, onOpenQuote, onExploreProducts }: ShowcaseHeroProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const items = useMemo(() => {
    const fromSlides = (slides || []).filter((s) => s && (s.image || s.title));
    if (fromSlides.length) {
      // The Hero tab edits `hero`, so its fields are the source of truth for the
      // first slide; extra slides keep their own content.
      if (!content) return fromSlides;
      const [first, ...rest] = fromSlides;
      return [
        {
          ...first,
          title: content.title || first.title,
          titleAr: content.titleAr || first.titleAr,
          subtitle: content.subtitle || first.subtitle,
          subtitleAr: content.subtitleAr || first.subtitleAr,
          image: content.image || first.image,
          primaryBtnText: content.primaryBtnText || first.primaryBtnText,
          primaryBtnTextAr: content.primaryBtnTextAr || first.primaryBtnTextAr,
          secondaryBtnText: content.secondaryBtnText || first.secondaryBtnText,
          secondaryBtnTextAr: content.secondaryBtnTextAr || first.secondaryBtnTextAr,
        } as HeroSlide,
        ...rest,
      ];
    }
    if (!content) return [];
    return [
      {
        title: content.title,
        titleAr: content.titleAr,
        subtitle: content.subtitle,
        subtitleAr: content.subtitleAr,
        image: content.image,
        primaryBtnText: content.primaryBtnText,
        primaryBtnTextAr: content.primaryBtnTextAr,
        secondaryBtnText: content.secondaryBtnText,
        secondaryBtnTextAr: content.secondaryBtnTextAr,
      } as HeroSlide,
    ];
  }, [slides, content]);

  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0);
  const active = items[index] || null;

  useEffect(() => {
    if (items.length < 2) return;
    setTick(0);
    const started = Date.now();
    const id = window.setInterval(() => {
      const p = Math.min(1, (Date.now() - started) / AUTOPLAY_MS);
      setTick(p);
      if (p >= 1) {
        setIndex((i) => (i + 1) % items.length);
      }
    }, 60);
    return () => window.clearInterval(id);
  }, [index, items.length]);

  const goTo = useCallback((i: number) => setIndex(i), []);

  if (!active) return null;

  const title = isAr ? active.titleAr || active.title : active.title;
  const subtitle = isAr ? active.subtitleAr || active.subtitle : active.subtitle;
  const primary = isAr ? active.primaryBtnTextAr || active.primaryBtnText : active.primaryBtnText;
  const secondary = isAr ? active.secondaryBtnTextAr || active.secondaryBtnText : active.secondaryBtnText;

  return (
    <section className="px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="hero-card-enter relative mx-auto max-w-[1240px] overflow-hidden rounded-[22px] sm:rounded-[30px] bg-[#eef3f2]">
        <div className="relative h-[440px] sm:h-[520px] lg:h-[590px]">
          {items.map((item, i) => (
            <img
              key={item.id || item.image || i}
              src={item.image || 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957624/zd8l2neultgprpxh8eoh.jpg'}
              alt={(isAr ? item.titleAr : item.title) || 'عصامكو'}
              loading={i === 0 ? 'eager' : 'lazy'}
              aria-hidden={i !== index}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ${isAr ? 'object-[30%_center]' : '-scale-x-100 object-[30%_center]'}`}
              style={{ opacity: i === index ? 1 : 0 }}
            />
          ))}

          {/* White wash under the copy, mirrored for Arabic. */}
          <div
            className="absolute inset-0"
            style={{
              background: isAr
                ? 'linear-gradient(270deg, rgba(250,250,248,0.97) 0%, rgba(250,250,248,0.95) 22%, rgba(250,250,248,0.82) 34%, rgba(250,250,248,0.5) 46%, rgba(250,250,248,0.18) 58%, rgba(250,250,248,0.03) 68%, rgba(250,250,248,0) 78%)'
                : 'linear-gradient(90deg, rgba(250,250,248,0.97) 0%, rgba(250,250,248,0.95) 22%, rgba(250,250,248,0.82) 34%, rgba(250,250,248,0.5) 46%, rgba(250,250,248,0.18) 58%, rgba(250,250,248,0.03) 68%, rgba(250,250,248,0) 78%)',
            }}
          />

          <div className="relative z-10 flex h-full flex-col justify-center px-6 sm:px-12 lg:px-16">
            <div className="max-w-[620px]">
              {active.badge || active.badgeAr ? (
                <span className="mb-4 inline-flex rounded-full bg-white/85 px-3 py-1 text-[12px] font-semibold text-[#1f3161]">
                  {isAr ? active.badgeAr || active.badge : active.badge}
                </span>
              ) : null}
              <h1 className="whitespace-pre-line text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#171a1e] sm:text-[38px] lg:text-[42px]">
                {title}
              </h1>
              <p className="mt-4 max-w-[430px] text-[14.5px] leading-relaxed text-[#3c4653] sm:text-[15.5px]">{subtitle}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="rounded-full bg-[#1f3161] px-6 py-3 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17264c] hover:shadow-[0_10px_24px_rgba(31,49,97,0.3)]"
                >
                  {primary || (isAr ? 'اطلب عرض سعر' : 'Request a Quote')}
                </button>
                <button
                  type="button"
                  onClick={onExploreProducts}
                  className="rounded-full border border-[#1f3161]/25 bg-white/70 px-6 py-3 text-[14px] font-semibold text-[#1f3161] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1f3161] hover:bg-white"
                >
                  {secondary || (isAr ? 'استكشف المنتجات' : 'Explore Products')}
                </button>
              </div>
            </div>
          </div>

          {items.length > 1 && (
            <div className="absolute bottom-5 z-10 flex items-center gap-2 px-6 sm:px-12 lg:px-16">
              {items.map((item, i) => (
                <button
                  key={item.id || item.image || i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={isAr ? `الشريحة ${i + 1}` : `Slide ${i + 1}`}
                  aria-current={i === index}
                  className="h-2 overflow-hidden rounded-full bg-[#1f3161]/20 transition-all duration-300"
                  style={{ width: i === index ? 34 : 8 }}
                >
                  <span
                    className="block h-full rounded-full bg-[#1f3161]"
                    style={{ width: i === index ? `${Math.max(6, tick * 100)}%` : 0 }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
