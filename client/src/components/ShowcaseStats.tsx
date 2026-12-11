'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { SiteContent } from '../types';

interface ShowcaseStatsProps {
  stats?: SiteContent['stats'];
  /** Live number of catalog categories, so the count can never drift from the catalog. */
  categoryCount?: number;
}

export const ShowcaseStats: React.FC<ShowcaseStatsProps> = ({ stats, categoryCount }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const defaultMetrics = [
    {
      value: stats?.founded || '1997',
      label: stats?.foundedLabel || 'Founded',
      labelAr: stats?.foundedLabelAr || 'سنة التأسيس',
    },
    {
      value: stats?.years || '+25',
      label: stats?.yearsLabel || 'Years',
      labelAr: stats?.yearsLabelAr || 'سنة',
    },
    {
      value: stats?.categories || '6',
      label: stats?.categoriesLabel || 'Categories',
      labelAr: stats?.categoriesLabelAr || 'تصنيفات',
    },
  ];

  const rawMetrics = stats?.metrics && stats.metrics.length > 0 ? stats.metrics : defaultMetrics;

  const metrics = rawMetrics.map((metric) => {
    const isCategories = /categor|تصنيف/i.test(`${metric.label} ${metric.labelAr || ''}`);
    return isCategories && categoryCount && categoryCount > 0
      ? { ...metric, value: String(categoryCount) }
      : metric;
  });

  const isoBadges = [
    { name: 'ISO 9001', src: '/images/showcase/iso_9001.svg' },
    { name: 'ISO 14001:2015', src: '/images/showcase/iso_14001.svg' },
    { name: 'ISO 45001:2018', src: '/images/showcase/iso_45001.svg' },
  ];

  return (
    <section className="section-shell py-10 sm:py-12">
      <div className="section-inner flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-12">
        {/* Metrics */}
        <div className="flex flex-wrap items-start justify-center sm:justify-start gap-x-12 sm:gap-x-20 gap-y-6 w-full sm:w-auto">
          {metrics.map((metric, idx) => {
            const label = isAr && metric.labelAr ? metric.labelAr : metric.label;
            return (
              <div key={idx} className="flex flex-col items-center sm:items-start">
                <span className="text-[32px] sm:text-[40px] font-extrabold leading-none tracking-[-0.02em] text-[#171a1e]">
                  {metric.value}
                </span>
                <span className="mt-2 text-[15px] sm:text-[20px] text-[#3c4653]">{label}</span>
              </div>
            );
          })}
        </div>

        {/* ISO seals */}
        <div className="flex items-center justify-center gap-5 sm:gap-7">
          {isoBadges.map((badge, idx) => (
            <div key={idx} className="relative w-[72px] h-[84px] sm:w-[88px] sm:h-[100px]" title={badge.name}>
              <Image
                src={badge.src}
                alt={badge.name}
                fill
                sizes="100px"
                className="object-contain select-none"
                priority
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
