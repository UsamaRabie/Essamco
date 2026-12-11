'use client';

import React from 'react';
import Image from 'next/image';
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

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 items-center gap-8 sm:gap-10">
            {brandLogos.map((brand, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectBrand && onSelectBrand(brand.slug)}
                className="relative w-full h-14 sm:h-16 flex items-center justify-center"
                title={isAr && brand.nameAr ? brand.nameAr : brand.name}
              >
                <Image
                  src={brand.image}
                  alt={brand.name}
                  width={180}
                  height={64}
                  className="object-contain max-h-14 w-auto grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
