'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { SiteContent, ShowcaseCard } from '../types';

interface ShowcaseInstitutionalProps {
  content?: SiteContent['institutional'];
  onOpenQuote?: () => void;
}

export const ShowcaseInstitutional: React.FC<ShowcaseInstitutionalProps> = ({ content }) => {
  const { language } = useLanguage();
  const router = useRouter();
  const isAr = language === 'ar';

  const title = isAr
    ? content?.titleAr || 'الحلول المؤسسية'
    : content?.title || 'Institutional Solutions';

  const subtitle = isAr
    ? content?.subtitleAr ||
      'توريد بالجملة، تعبئة مخصصة وتوثيق للمدارس والمستشفيات والقطاع الصناعي.'
    : content?.subtitle ||
      'Bulk supply, Custom packaging and documentation for schools, hospitals and industry.';

  const cards: ShowcaseCard[] = content?.cards || [];

  const handleCardClick = (slug: string) => {
    router.push(`/${language}/institutional/${slug}`);
  };

  const handleViewMore = () => {
    router.push(`/${language}/institutional`);
  };

  return (
    <section id="institutional" className="section-tint py-12 sm:py-14">
      <div className="section-shell">
        <div className="section-inner">
          <div className="text-start">
            <h2 className="section-title">{title}</h2>
            <p className="section-sub">{subtitle}</p>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
            {cards.map((card, idx) => {
              const cardTitle = isAr && card.titleAr ? card.titleAr : card.title;
              const cardSlug = card.slug || `solution-${idx + 1}`;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleCardClick(cardSlug)}
                  className="group relative h-[190px] sm:h-[200px] rounded-[24px] overflow-hidden bg-[#dfe7ea] text-start"
                >
                  <Image
                    src={card.image}
                    alt={cardTitle}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex min-h-[54px] items-center bg-white/95 px-4 py-3 backdrop-blur-[2px]">
                    <h3 className="line-clamp-2 text-[15px] sm:text-base font-semibold leading-snug text-[#171a1e]">
                      {cardTitle}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleViewMore}
              className="btn-navy h-12 w-full sm:w-[380px] text-sm"
            >
              {isAr ? 'عرض المزيد' : 'View More'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
