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
  { name: 'Brillant', nameAr: 'بريليانت', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/rymthyi4ab7webrgrc4s.jpg' },
  { name: 'SaVon', nameAr: 'سافون', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957452/crucn98tkl1dhl1lkgp0.jpg' },
  { name: 'Whiff', nameAr: 'ويف', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957452/eevypzrq8wok3rnenfj4.jpg' },
  { name: 'Power 3', nameAr: 'باور ٣', image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/im76pledzvvctx93d5xi.jpg' },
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
        <Reveal animate={false}>
          <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-4 sm:gap-10">
            {brands.map((brand) => (
              <div key={brand.name} className="flex items-center justify-center">
                <img
                  src={brand.image || brand.logo || ''}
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
