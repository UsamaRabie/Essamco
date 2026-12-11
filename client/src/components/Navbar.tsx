'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const { language, setLanguage, direction } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const isAr = language === 'ar';

  const navLinks = [
    { label: isAr ? 'الرئيسية' : 'Home', href: `/${language}` },
    { label: isAr ? 'منتجاتنا' : 'Products', href: `/${language}/products` },
    { label: isAr ? 'من نحن' : 'About Us', href: `/${language}/about` },
    { label: isAr ? 'تواصل معنا' : 'Contact Us', href: `/${language}/contact` },
  ];

  const moreLinks = [
    { label: isAr ? 'الحلول المؤسسية' : 'Institutional Solutions', href: `/${language}/institutional` },
    { label: isAr ? 'التصنيع للغير' : 'Private Label', href: `/${language}/private-label` },
  ];

  return (
    <header
      className={`w-full sticky top-0 z-40 bg-white transition-shadow duration-300 border-b border-[#ececec] ${
        scrolled ? 'shadow-[0_1px_12px_rgba(23,26,30,0.06)]' : ''
      }`}
    >
      <div className="section-shell">
        <div className="section-inner flex items-center justify-between h-[72px] lg:h-[84px] gap-6">
          {/* Brand */}
          <a href={`/${language}`} className="flex items-center shrink-0" aria-label="Essamco">
            <Image
              src="/images/logo-essamco.png"
              alt="ESSAMCO International Chemicals Co."
              width={140}
              height={73}
              className="object-contain w-[104px] lg:w-[126px] h-auto"
              priority
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-[#171a1e] hover:text-[#1f3161] transition-colors py-2"
              >
                {link.label}
              </a>
            ))}

            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                className="flex items-center gap-1.5 text-[15px] font-medium text-[#171a1e] hover:text-[#1f3161] transition-colors py-2"
                aria-expanded={moreOpen}
                aria-haspopup="true"
              >
                <span>{isAr ? 'المزيد' : 'More'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                  strokeWidth={1.75}
                />
              </button>
              {moreOpen && (
                <div className="absolute top-full mt-2 end-0 min-w-[230px] bg-white rounded-2xl border border-[#e7e8eb] shadow-lg py-2">
                  {moreLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMoreOpen(false)}
                      className="block px-4 py-2.5 text-sm text-[#3c4653] hover:bg-[#eef3f2] hover:text-[#1f3161] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLanguage(isAr ? 'en' : 'ar')}
              className="flex items-center gap-1.5 text-[15px] font-medium text-[#171a1e] hover:text-[#1f3161] transition-colors"
              aria-label={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
            >
              <span>{isAr ? 'العربية' : 'English'}</span>
              <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenQuote}
              className="btn-navy px-6 h-[46px] text-[15px]"
            >
              {isAr ? 'اطلب عرض السعر' : 'Request a Quote'}
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(isAr ? 'en' : 'ar')}
              className="text-[13px] font-medium text-[#171a1e] px-2 py-1.5"
              aria-label={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
            >
              {isAr ? 'English' : 'العربية'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="w-10 h-10 rounded-full bg-[#1f3161] text-white flex items-center justify-center"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#ececec] px-4 pb-6 pt-2 shadow-lg">
          <div className="flex flex-col">
            {[...navLinks, ...moreLinks].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-[15px] font-medium text-[#171a1e] border-b border-[#f1f2f4] last:border-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="btn-navy w-full h-12 text-sm mt-4"
            >
              {isAr ? 'اطلب عرض السعر' : 'Request a Quote'}
            </button>
          </div>
        </div>
      )}
      <span className="sr-only">{direction}</span>
    </header>
  );
};
