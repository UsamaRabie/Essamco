'use client';

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import { useLanguage } from '../../../context/LanguageContext';
import { Navbar } from '../../../components/Navbar';
import { ShowcaseFooter } from '../../../components/ShowcaseFooter';
import { GeneralQuoteModal } from '../../../components/GeneralQuoteModal';
import { fetchSiteContent } from '../../../lib/api';
import { SiteContent } from '../../../types';

interface PageProps {
  params: Promise<{ lang: string }>;
}

const isoBadges = [
  { name: 'ISO 9001', src: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957486/xxzlgsq0zwdnjz80wcg6.svg' },
  { name: 'ISO 14001:2015', src: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957474/nriaeznnijgzpsts3etj.svg' },
  { name: 'ISO 45001:2018', src: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957480/idylpupxyrispamggox0.svg' },
];

export default function LocalizedAbout({ params }: PageProps) {
  const resolvedParams = use(params);
  const isAr = resolvedParams.lang === 'ar';
  const { language, setLanguage } = useLanguage();

  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    if (language !== (isAr ? 'ar' : 'en')) setLanguage(isAr ? 'ar' : 'en');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAr]);

  useEffect(() => {
    fetchSiteContent().then((content) => {
      if (content) setSiteContent(content);
    });
  }, []);

  // Every string on this page comes from the dashboard.
  const about = siteContent?.about;
  const t = (en?: string, ar?: string) => (isAr ? ar || en || '' : en || '');
  const principles = about?.principles || [];

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf8]">
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />

      <main className="flex-1">
        {/* Who we are */}
        <section className="section-shell pt-6 sm:pt-8">
          <div className="section-inner">
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#dfe7ea]">
              <div className="absolute inset-0">
                {/* A plain img, so a URL the admin pasted or uploaded from the
                    dashboard renders whatever host it lives on. */}
                <img
                  src={about?.image || 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957659/kmjqrpo0fewvyzomjkk8.jpg'}
                  alt={t(about?.title, about?.titleAr)}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 about-wash" dir={isAr ? 'rtl' : 'ltr'} />
              <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 max-w-[640px]">
                <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.02em] text-[#171a1e]">
                  {t(about?.title, about?.titleAr)}
                </h1>
                <p className="mt-4 text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.7] text-[#3c4653]">
                  {t(about?.intro, about?.introAr)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="section-shell py-10 sm:py-12">
          <div className="section-inner grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-[#1f3161] text-white p-7 sm:p-9">
              <p className="text-[15px] text-white/70">{t(about?.visionEyebrow, about?.visionEyebrowAr)}</p>
              <h2 className="text-[24px] sm:text-[28px] font-extrabold mt-1">{t(about?.visionTitle, about?.visionTitleAr)}</h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-white/85">{t(about?.visionText, about?.visionTextAr)}</p>
            </div>
            <div className="rounded-[24px] bg-[#eef3f2] p-7 sm:p-9">
              <p className="text-[15px] text-[#9ba0a6]">{t(about?.missionEyebrow, about?.missionEyebrowAr)}</p>
              <h2 className="text-[24px] sm:text-[28px] font-extrabold mt-1 text-[#171a1e]">
                {t(about?.missionTitle, about?.missionTitleAr)}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#3c4653]">{t(about?.missionText, about?.missionTextAr)}</p>
            </div>
          </div>
        </section>

        {/* Certified standards */}
        <section className="section-shell pb-2">
          <div className="section-inner">
            <h2 className="section-title text-start">{t(about?.standardsTitle, about?.standardsTitleAr)}</h2>
            <p className="section-sub">{t(about?.standardsSubtitle, about?.standardsSubtitleAr)}</p>
          </div>
        </section>

        <section className="section-tint py-10 sm:py-12 mt-6">
          <div className="section-inner flex items-center justify-center gap-8 sm:gap-16">
            {isoBadges.map((badge) => (
              <div key={badge.name} className="relative w-[90px] h-[104px] sm:w-[120px] sm:h-[136px]" title={badge.name}>
                <Image src={badge.src} alt={badge.name} fill sizes="140px" className="object-contain" />
              </div>
            ))}
          </div>
        </section>

        {/* Principles */}
        <section className="bg-white py-12 sm:py-14">
          <div className="section-shell">
            <div className="section-inner">
              <h2 className="section-title text-start">{t(about?.principlesTitle, about?.principlesTitleAr)}</h2>
              <p className="section-sub">{t(about?.principlesSubtitle, about?.principlesSubtitleAr)}</p>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                {principles.map((p, idx) => {
                  const navy = idx % 2 === 0;
                  return (
                    <div
                      key={`${p.title}-${idx}`}
                      className={`rounded-[20px] p-6 ${navy ? 'bg-[#1f3161] text-white' : 'bg-[#eef3f2] text-[#171a1e]'}`}
                    >
                      <h3 className="text-[16px] font-bold">{t(p.title, p.titleAr)}</h3>
                      <p className={`mt-2 text-[14px] leading-[1.6] ${navy ? 'text-white/80' : 'text-[#3c4653]'}`}>
                        {t(p.desc, p.descAr)}
                      </p>
                    </div>
                  );
                })}
              </div>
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
