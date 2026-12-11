'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { CountUp } from './CountUp';
import { Reveal } from './Reveal';
import { SiteContent } from '../types';

interface ShowcaseStatsProps {
  stats?: SiteContent['stats'];
  categoryCount?: number;
  seals?: { image: string; alt?: string; altAr?: string }[];
}

export function ShowcaseStats({ stats, categoryCount, seals: sealContent }: ShowcaseStatsProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  // The dashboard edits stats.metrics[]; the flat founded/years fields are the
  // older shape and stay as a fallback so an unedited seed still renders.
  const m = stats?.metrics || [];
  const founded = m[0]?.value || stats?.founded || '1997';
  const years = parseInt(String(m[1]?.value || stats?.years || '25').replace(/[^0-9]/g, ''), 10) || 25;
  // The categories figure is the live count from the catalogue; the seeded stat is only
  // a fallback for the first paint, before the catalogue has loaded.
  const cats =
    categoryCount && categoryCount > 0
      ? categoryCount
      : parseInt(String(m[2]?.value || stats?.categories || '0').replace(/[^0-9]/g, ''), 10) || 0;

  const items = [
    { value: founded, label: isAr ? m[0]?.labelAr || stats?.foundedLabelAr || 'سنة التأسيس' : m[0]?.label || stats?.foundedLabel || 'Founded', count: false },
    { value: years, prefix: '+', label: isAr ? m[1]?.labelAr || stats?.yearsLabelAr || 'سنة خبرة' : m[1]?.label || stats?.yearsLabel || 'Years of experience', count: true },
    { value: cats, label: isAr ? m[2]?.labelAr || stats?.categoriesLabelAr || 'تصنيفات' : m[2]?.label || stats?.categoriesLabel || 'Categories', count: true },
  ];

  // Certification seals are uploaded from the dashboard; these are only the last-resort
  // defaults if the content document has none.
  const seals = (sealContent && sealContent.length
    ? sealContent
    : [
        { image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957485/pca4jfks6x5ev4opz3ud.png', alt: 'ISO 9001', altAr: 'أيزو 9001' },
        { image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957473/cmjcsaxawol4li7wtdjv.png', alt: 'ISO 14001', altAr: 'أيزو 14001' },
        { image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957479/rphc1uajlybkybgpc9ci.png', alt: 'ISO 45001', altAr: 'أيزو 45001' },
      ]
  ).filter((seal) => seal?.image);


  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16">
      <Reveal distance={280}>
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="grid flex-1 grid-cols-3 items-center gap-4 sm:gap-10">
            {items.map((item) => (
              <div key={item.label} className="text-center sm:text-start">
                <div className="text-[28px] font-extrabold leading-none tracking-[-0.02em] text-[#171a1e] sm:text-[42px]">
                  {item.count ? <CountUp value={item.value as number} prefix={item.prefix || ''} /> : item.value}
                </div>
                <div className="mt-2 text-[12px] text-[#8a929a] sm:text-[13.5px]">{item.label}</div>
              </div>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            {seals.map((seal) => (
              <Image
                key={seal.image}
                src={seal.image}
                alt={(isAr ? seal.altAr || seal.alt : seal.alt) || 'ISO'}
                width={44}
                height={50}
                className="h-[50px] w-auto object-contain mix-blend-multiply"
              />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
