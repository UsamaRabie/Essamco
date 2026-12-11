'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { Check } from 'lucide-react';
import { SiteContent } from '../types';

interface ShowcaseWhyUsProps {
  content?: SiteContent['whyChooseUs'];
  onOpenQuote: () => void;
}

export const ShowcaseWhyUs: React.FC<ShowcaseWhyUsProps> = ({ content, onOpenQuote }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const title = isAr ? content?.titleAr || 'لماذا تختارنا' : content?.title || 'Why Choose Us';

  const subtitle = isAr
    ? content?.subtitleAr || 'صُممنا لنقدم أكثر من مجرد منتجات'
    : content?.subtitle || 'Built to Deliver More Than Just Products';

  const btnText = isAr ? content?.btnTextAr || 'اطلب عرض سعر' : content?.btnText || 'Request a Quote';

  const image = content?.image || '/images/showcase/why_us_scientist_hd.png';
  const points = content?.points || [];

  return (
    <section id="why-us" className="bg-white py-12 sm:py-16">
      <div className="section-shell">
        <div className="section-inner grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-stretch">
          {/* Image card with overlay title */}
          <div className="relative h-[320px] sm:h-[420px] lg:h-auto lg:min-h-[480px] rounded-[24px] overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-transparent" />
            <div className="relative z-10 p-6 sm:p-8 text-start">
              <h2 className="text-[26px] sm:text-[30px] font-extrabold text-white leading-tight tracking-[-0.01em]">
                {title}
              </h2>
              <p className="mt-2 text-[15px] text-white/85">{subtitle}</p>
            </div>
          </div>

          {/* Points + CTA */}
          <div className="flex flex-col justify-between gap-8">
            <ul className="space-y-6">
              {points.map((pt, idx) => {
                const ptTitle = isAr && pt.titleAr ? pt.titleAr : pt.title;
                const ptDesc = isAr && pt.descAr ? pt.descAr : pt.desc;
                return (
                  <li key={idx} className="flex items-start gap-4">
                    <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full border border-[#1f3161] text-[#1f3161] flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                    <div className="text-start">
                      <h3 className="text-[16px] font-semibold text-[#171a1e] leading-snug">{ptTitle}</h3>
                      <p className="mt-1 text-[15px] leading-[1.55] text-[#3c4653]">{ptDesc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <button type="button" onClick={onOpenQuote} className="btn-navy h-[52px] w-full text-[15px]">
              {btnText}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
