'use client';

import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BrandItem } from '../types';

interface ShowcaseBrandsProps {
  content?: BrandItem[];
  onSelectBrand?: (brandSlug?: string) => void;
}

export const ShowcaseBrands: React.FC<ShowcaseBrandsProps> = ({ content, onSelectBrand }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const brandLogos = content || [];

  return (
    <section id="brands" className="section-tint py-12 sm:py-14">
      <div className="section-shell">
        <div className="section-inner">
          <h2 className="section-title text-start">{isAr ? 'علاماتنا التجارية' : 'Our Brands'}</h2>

          <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-4 sm:gap-10">
            {brandLogos.map((brand, idx) => {
              const name = isAr && brand.nameAr ? brand.nameAr : brand.name;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectBrand && onSelectBrand(brand.slug)}
                  className="group flex h-16 w-full items-center justify-center"
                  title={name}
                >
                  <span className="text-center text-lg font-semibold tracking-[0.12em] text-[#8f959d] uppercase transition-colors duration-300 group-hover:text-[#1f3161] sm:text-xl">
                    {name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
