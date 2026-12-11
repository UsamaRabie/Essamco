'use client';

import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';
import { BrandItem } from '../types';

interface Props {
  content?: BrandItem[];
  onSelectBrand: () => void;
}

const FALLBACK: BrandItem[] = [
  { name: 'Brillant', nameAr: 'بريليانت', image: '/images/ref/brands/brillant.jpg' },
  { name: 'SaVon', nameAr: 'سافون', image: '/images/ref/brands/savon.jpg' },
  { name: 'Whiff', nameAr: 'ويف', image: '/images/ref/brands/whiff.jpg' },
  { name: 'Power 3', nameAr: 'باور ٣', image: '/images/ref/brands/power3.jpg' },
];

export function ShowcaseBrands({ content }: Props) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const brands = content && content.length ? content : FALLBACK;

  return (
    <section className="bg-[#ecf5f2] py-12 sm:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center text-[22px] font-extrabold tracking-[-0.01em] text-[#171a1e] sm:text-[28px]">
            {isAr ? 'علاماتنا التجارية' : 'Our brands'}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-4 sm:gap-10">
            {brands.map((brand) => (
              <div key={brand.name} className="flex items-center justify-center">
                <img
                  src={brand.logo || brand.image || ''}
                  alt={isAr ? brand.nameAr || brand.name : brand.name}
                  className="h-14 w-auto max-w-[190px] object-contain opacity-95 transition-all duration-500 hover:opacity-100 hover:scale-105 sm:h-24"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
