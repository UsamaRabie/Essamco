'use client';

import React from 'react';
import Link from 'next/link';
import { Product } from '../types';

/**
 * Catalogue card: a fixed image box so the pack can never spill or push the
 * button, then name, one line of description, and a full-width View button.
 * Equal heights keep a row tidy whatever the title length.
 */
export function ProductCard({ product, lang }: { product: Product; lang: string }) {
  const isAr = lang === 'ar';
  const name = isAr ? product.nameAr || product.name : product.name;
  const description = isAr ? product.descriptionAr || product.description : product.description;
  const firstSentence = (description || '').split(/(?<=[.!?])\s/)[0];
  // Cut on a word boundary, short enough that the two-line box never has to
  // clip a word: 64 characters is under two lines at the narrowest four-column
  // card width (1440px viewport), so the ellipsis is always ours, not CSS's.
  const oneLine =
    firstSentence.length > 64 ? `${firstSentence.slice(0, 64).replace(/\s+\S*$/, '')}…` : firstSentence;

  return (
    <Link
      href={`/${lang}/products/${product.slug}`}
      className="group flex h-full min-w-0 flex-col rounded-[16px] border border-[#e9eceb] bg-white p-2 transition-all duration-400 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_18px_36px_rgba(16,24,40,0.12)]"
    >
      {/* A tinted backdrop with multiply blending, so a pack photographed on white
          still reads at card size instead of dissolving into the panel. */}
      <div className="relative h-[180px] w-full overflow-hidden rounded-[12px] bg-[radial-gradient(circle_at_50%_35%,#ffffff_0%,#eef5f3_55%,#dfe9e6_100%)]">
        <img
          src={product.image}
          alt={name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-3 mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.08]"
        />
      </div>
      <div className="flex flex-1 flex-col px-2 pb-1 pt-3">
        <h3 className="line-clamp-2 text-[15px] font-bold leading-snug text-[#171a1e]">{name}</h3>
        <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-[#8a929a]">{oneLine}</p>
        <span className="mt-auto block w-full rounded-[10px] bg-[#1f3161] py-2.5 pt-2.5 text-center text-[13.5px] font-semibold text-white transition-colors group-hover:bg-[#17264c]" style={{ marginTop: 'auto' }}>
          {isAr ? 'عرض' : 'View'}
        </span>
      </div>
    </Link>
  );
}
