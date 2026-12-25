'use client';

import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';
import { SiteContent } from '../types';

interface Props {
  content?: SiteContent['whyChooseUs'];
  onOpenQuote: () => void;
}

export function ShowcaseWhyUs({ content, onOpenQuote }: Props) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const points = content?.points || [];

  return (
    <section id="why-us" className="bg-[#fafaf8] py-14 sm:py-20">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <div className="overflow-hidden rounded-[24px]">
            <img
              src={content?.image || 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957458/jwinkxnkbd1qqwna75pd.jpg'}
              alt={(isAr ? content?.titleAr : content?.title) || (isAr ? 'لماذا عصامكو' : 'Why ESSAMCO')}
              loading="lazy"
              className="h-[320px] w-full object-cover sm:h-[420px]"
            />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <h2 className="text-[24px] font-extrabold tracking-[-0.01em] text-[#171a1e] sm:text-[32px]">
              {isAr ? content?.titleAr || 'لماذا عصامكو' : content?.title || 'Why Essamco'}
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#3c4653] sm:text-[15px]">
              {isAr ? content?.subtitleAr || '' : content?.subtitle || ''}
            </p>
          </Reveal>
          <ul className="mt-7 space-y-4">
            {points.map((point, i) => (
              <Reveal as="li" key={point.title} animate={false}>
                <div className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eef3f2] text-[#1f3161]">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-[#171a1e]">{isAr ? point.titleAr || point.title : point.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#3c4653]">{isAr ? point.descAr || point.desc : point.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal animate={false}>
            <button
              type="button"
              onClick={onOpenQuote}
              className="mt-8 rounded-full bg-[#1f3161] px-7 py-3 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17264c] hover:shadow-[0_10px_24px_rgba(31,49,97,0.28)]"
            >
              {isAr ? content?.btnTextAr || 'اطلب عرض سعر' : content?.btnText || 'Request a Quote'}
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
