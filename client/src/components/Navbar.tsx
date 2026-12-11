'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { SiteContent } from '../types';
import { getSiteContentOnce } from '../lib/siteContentOnce';

interface NavbarProps {
  onOpenQuote: () => void;
  branding?: SiteContent['branding'];
  navSettings?: SiteContent['navSettings'];
}

export function Navbar({ onOpenQuote, branding, navSettings }: NavbarProps) {
  const { language, setLanguage } = useLanguage();
  const isAr = language === 'ar';
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // The navbar renders on every page, so it loads the dashboard labels itself when
  // the page does not hand them down.
  const [loadedNav, setLoadedNav] = useState<SiteContent['navSettings']>(undefined);
  useEffect(() => {
    if (navSettings) return;
    let alive = true;
    getSiteContentOnce(pathname).then((c) => {
      if (alive) setLoadedNav(c?.navSettings);
    });
    return () => {
      alive = false;
    };
  }, [navSettings, pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMoreOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const logo =
    branding?.logo?.trim() ||
    'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957444/npnsojojbdx9vfkkuchg.png';
  const logoAlt = (isAr ? branding?.logoAltAr : branding?.logoAlt)?.trim() || (isAr ? 'شعار عصامكو' : 'Essamco logo');

  const rest = pathname.replace(/^\/(en|ar)/, '');
  const otherLang = isAr ? 'en' : 'ar';

  // every nav label comes from SiteContent.navSettings; the literals are only a fallback
  const nav = navSettings || loadedNav;
  const label = (key: string, fallback: string) => {
    const raw = (nav as unknown as Record<string, string | undefined>)?.[isAr ? `${key}Ar` : key];
    return raw?.trim() || fallback;
  };

  const links = [
    { label: label('home', isAr ? 'الرئيسية' : 'Home'), href: `/${language}` },
    { label: label('products', isAr ? 'المنتجات' : 'Products'), href: `/${language}/products` },
    { label: label('about', isAr ? 'من نحن' : 'About Us'), href: `/${language}/about` },
    { label: label('contact', isAr ? 'اتصل بنا' : 'Contact Us'), href: `/${language}/contact` },
  ];

  const moreLinks = [
    { label: label('careers', isAr ? 'الوظائف' : 'Careers'), href: `/${language}/careers` },
    { label: label('faq', isAr ? 'الأسئلة الشائعة' : 'FAQ'), href: `/${language}/faq` },
    { label: label('blog', isAr ? 'المدونة' : 'Blog'), href: `/${language}/blog` },
  ];

  const isActive = (href: string) => pathname === href || (href !== `/${language}` && pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_1px_0_rgba(0,0,0,0.06),0_6px_24px_rgba(16,24,40,0.06)]' : 'shadow-[0_1px_0_rgba(0,0,0,0.04)]'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={`/${language}`} className="flex shrink-0 items-center gap-2" aria-label={logoAlt}>
          <Image
            src={logo}
            alt={logoAlt}
            width={140}
            height={73}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label={isAr ? 'القائمة الرئيسية' : 'Main menu'}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-2 text-[14px] font-medium text-[#3c4653] transition-colors hover:text-[#1f3161]"
            >
              {link.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-center rounded-full bg-[#1f3161] transition-transform duration-300 ${
                  isActive(link.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </Link>
          ))}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className="group flex items-center gap-1.5 py-2 text-[14px] font-medium text-[#3c4653] transition-colors hover:text-[#1f3161]"
            >
              {label('more', isAr ? 'المزيد' : 'More')}
              <svg className={`h-3.5 w-3.5 transition-transform duration-300 ${moreOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-center scale-x-0 rounded-full bg-[#1f3161] transition-transform duration-300 group-hover:scale-x-100" />
            </button>
            <div
              className={`absolute ${isAr ? 'right-0' : 'left-0'} top-full mt-2 w-48 origin-top rounded-2xl border border-[#e7e8eb] bg-white p-2 shadow-[0_12px_32px_rgba(16,24,40,0.12)] transition-all duration-200 ${
                moreOpen ? 'pointer-events-auto scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
              }`}
            >
              {moreLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-xl px-3 py-2 text-[13.5px] text-[#3c4653] transition-colors hover:bg-[#eef3f2] hover:text-[#1f3161]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={`/${otherLang}${rest}`}
            onClick={() => setLanguage(otherLang)}
            className="hidden items-center gap-1.5 rounded-full px-2 py-1 text-[14px] font-medium text-[#3c4653] transition-colors hover:text-[#1f3161] sm:flex"
          >
            {isAr ? 'English' : 'العربية'}
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden rounded-full bg-[#1f3161] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17264c] hover:shadow-[0_8px_20px_rgba(31,49,97,0.28)] sm:block"
          >
            {label('quote', isAr ? 'اطلب عرض سعر' : 'Request a Quote')}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={isAr ? 'القائمة' : 'Menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e7e8eb] lg:hidden"
          >
            <svg className="h-5 w-5 text-[#1f3161]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-[#eef0f2] bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-[1240px] px-4 py-3">
          {[...links, ...moreLinks].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#3c4653] hover:bg-[#eef3f2]"
            >
              {link.label}
            </Link>
          ))}
          <Link href={`/${otherLang}${rest}`} className="block rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#1f3161]">
            {isAr ? 'English' : 'العربية'}
          </Link>
          <button
            type="button"
            onClick={onOpenQuote}
            className="mt-2 w-full rounded-full bg-[#1f3161] py-3 text-[14px] font-semibold text-white"
          >
            {label('quote', isAr ? 'اطلب عرض سعر' : 'Request a Quote')}
          </button>
        </div>
      </div>
    </header>
  );
}
