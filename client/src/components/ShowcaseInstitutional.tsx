'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';
import { SiteContent } from '../types';

interface Props {
  content?: SiteContent['institutional'];
  onOpenQuote: () => void;
}

export function ShowcaseInstitutional({ content }: Props) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const cards = (content?.cards || []).slice(0, 3);

  return (
    <section id="institutional" className="bg-[#eef3f2] py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <Reveal>
          <div className="max-w-[640px]">
            <h2 className="text-[24px] font-extrabold tracking-[-0.01em] text-[#171a1e] sm:text-[32px]">
              {isAr ? content?.titleAr || 'الحلول المؤسسية' : content?.title || 'Institutional solutions'}
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#3c4653] sm:text-[15px]">
              {isAr ? content?.subtitleAr || '' : content?.subtitle || ''}
            </p>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <Reveal key={card.slug || card.title} animate={false}>
              <Link
                href={card.slug ? `/${language}/institutional/${card.slug}` : `/${language}/institutional`}
                className="group block overflow-hidden rounded-[22px] bg-white p-2.5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(16,24,40,0.12)]"
              >
                <div className="overflow-hidden rounded-[16px]">
                  <img
                    src={card.image}
                    alt={isAr ? card.titleAr || card.title : card.title}
                    className="h-[210px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                </div>
                <div className="px-3 pb-3 pt-4">
                  <h3 className="text-[15.5px] font-bold leading-snug text-[#171a1e]">
                    {isAr ? card.titleAr || card.title : card.title}
                  </h3>
                  {(card.shortDescription || card.shortDescriptionAr) && (
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-[#8a929a]">
                      {isAr ? card.shortDescriptionAr || card.shortDescription : card.shortDescription}
                    </p>
                  )}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal animate={false}>
          <div className="mt-9 flex justify-center">
            <Link
              href={`/${language}/institutional`}
              className="rounded-full bg-[#1f3161] px-7 py-3 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17264c] hover:shadow-[0_10px_24px_rgba(31,49,97,0.28)]"
            >
              {isAr ? 'اعرف المزيد' : 'Learn more'}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
