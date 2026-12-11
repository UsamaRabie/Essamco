'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Navbar } from './Navbar';
import { ShowcaseFooter } from './ShowcaseFooter';
import { GeneralQuoteModal } from './GeneralQuoteModal';
import { fetchSiteContent } from '../lib/api';
import { SiteContent } from '../types';

interface InfoPageProps {
  lang: 'en' | 'ar';
  slug: string;
}

interface InfoSection {
  title?: string;
  titleAr?: string;
  body?: string;
  bodyAr?: string;
}

interface InfoPageContent {
  slug: string;
  title?: string;
  titleAr?: string;
  intro?: string;
  introAr?: string;
  image?: string;
  sections?: InfoSection[];
}

/**
 * Packaging, FAQ, Blog and Careers share one layout. Their words live in site
 * content, so the dashboard owns them the same way it owns every other page.
 */
export function InfoPage({ lang, slug }: InfoPageProps) {
  const isAr = lang === 'ar';
  const Chevron = isAr ? ChevronLeft : ChevronRight;
  const { setLanguage } = useLanguage();
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    setLanguage(isAr ? 'ar' : 'en');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAr]);

  useEffect(() => {
    fetchSiteContent().then((content) => {
      if (content) setSiteContent(content);
    });
  }, []);

  const pages = (siteContent as any)?.infoPages as InfoPageContent[] | undefined;
  const page = pages?.find((p) => p.slug === slug);
  const t = (en?: string, ar?: string) => (isAr ? ar || en || '' : en || '');

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf8]">
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />

      <main className="flex-1">
        <div className="section-shell pt-6">
          <div className="section-inner">
            <nav className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1f3161] px-5 text-[13px] text-white">
              <Link href={`/${lang}`} className="text-white/80 hover:text-white">
                {isAr ? 'الرئيسية' : 'Home'}
              </Link>
              <Chevron className="w-4 h-4 text-white/60" />
              <span className="font-semibold">{t(page?.title, page?.titleAr)}</span>
            </nav>
          </div>
        </div>

        <section className="section-shell py-8 sm:py-10">
          <div className="section-inner">
            <h1 className="max-w-[820px] text-[28px] sm:text-[36px] font-extrabold leading-tight tracking-[-0.01em] text-[#171a1e]">
              {t(page?.title, page?.titleAr)}
            </h1>
            <p className="mt-3 max-w-[720px] text-[15px] leading-[1.7] text-[#3c4653]">
              {t(page?.intro, page?.introAr)}
            </p>

            {page?.image ? (
              <div className="relative mt-7 h-[220px] sm:h-[300px] w-full overflow-hidden rounded-[24px] bg-[#eef3f2]">
                <Image src={page.image} alt={t(page?.title, page?.titleAr)} fill sizes="100vw" className="object-cover" />
              </div>
            ) : null}

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {(page?.sections || []).map((section, index) => (
                <article
                  key={`${section.title}-${index}`}
                  className="rounded-[20px] border border-[#e7e8eb] bg-white p-6"
                >
                  <h2 className="text-[17px] font-bold text-[#171a1e]">{t(section.title, section.titleAr)}</h2>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[#3c4653]">{t(section.body, section.bodyAr)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ShowcaseFooter
        content={siteContent?.footerSettings}
        socialLinks={siteContent?.socialLinks}
        contact={siteContent?.contactInfo}
      />
      <GeneralQuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
