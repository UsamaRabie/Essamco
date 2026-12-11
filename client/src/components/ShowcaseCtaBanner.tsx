'use client';

import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';
import { SiteContent } from '../types';

interface Props {
  content?: SiteContent['partnershipCta'];
  onOpenQuote: () => void;
}

export function ShowcaseCtaBanner({ content, onOpenQuote }: Props) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <section className="bg-[#fafaf8] px-4 pb-14 sm:px-6 sm:pb-20">
      <Reveal>
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[26px] bg-[#1f3161] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-white/5" />
          <div className="relative">
            <h2 className="mx-auto max-w-[720px] text-[22px] font-extrabold leading-snug text-white sm:text-[30px]">
              {isAr ? content?.titleAr || 'هل أنت مستعد لمناقشة شراكة سوية؟' : content?.title || 'Ready to talk about a supply partnership?'}
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
              {isAr ? content?.subtitleAr || '' : content?.subtitle || ''}
            </p>
            <button
              type="button"
              onClick={onOpenQuote}
              className="mt-7 rounded-full bg-white px-7 py-3 text-[14px] font-semibold text-[#1f3161] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef3f2] hover:shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
            >
              {isAr ? content?.btnTextAr || 'اتصل بنا' : content?.btnText || 'Contact us'}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
