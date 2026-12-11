'use client';

import React from 'react';
import Link from 'next/link';
import { Product } from '../types';

/**
 * The catalogue card: pale panel with the pack photograph, name, one line of
 * description, and a full-width View button, as in the reference.
 */
export function ProductCard({ product, lang }: { product: Product; lang: string }) {
  const isAr = lang === 'ar';
  const name = isAr ? product.nameAr || product.name : product.name;
  const description = isAr ? product.descriptionAr || product.description : product.description;
  const oneLine = (description || '').split(/(?<=[.!?])\s/)[0].slice(0, 90);

  return (
    <Link
      href={`/${lang}/products/${product.slug}`}
      className="group flex flex-col rounded-[16px] border border-[#e9eceb] bg-white p-2 transition-all duration-400 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_18px_36px_rgba(16,24,40,0.12)]"
    >
      <div className="flex h-[190px] items-center justify-center overflow-hidden rounded-[12px] bg-[#eef5f3] p-2">
        <img
          src={product.image}
          alt={name}
          loading="lazy"
          className="h-full w-full scale-[1.06] object-contain transition-transform duration-700 group-hover:scale-[1.14]"
        />
      </div>
      <div className="flex flex-1 flex-col px-2 pb-1 pt-3">
        <h3 className="text-[15px] font-bold leading-snug text-[#171a1e]">{name}</h3>
        <p className="mt-1 line-clamp-1 text-[12.5px] text-[#8a929a]">{oneLine}</p>
        <span className="mt-3 block w-full rounded-[10px] bg-[#1f3161] py-2.5 text-center text-[13.5px] font-semibold text-white transition-colors group-hover:bg-[#17264c]">
          {isAr ? 'عرض' : 'View'}
        </span>
      </div>
    </Link>
  );
}
