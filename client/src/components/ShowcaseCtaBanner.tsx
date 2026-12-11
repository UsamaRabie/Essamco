'use client';

import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SiteContent } from '../types';

interface ShowcaseCtaBannerProps {
  content?: SiteContent['partnershipCta'];
  onOpenQuote: () => void;
}

export const ShowcaseCtaBanner: React.FC<ShowcaseCtaBannerProps> = ({ content, onOpenQuote }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const title = isAr
    ? content?.titleAr || 'جاهز لمناقشة شراكة توريد؟'
    : content?.title || 'Ready to discuss a supply partnership';

  const subtitle = isAr
    ? content?.subtitleAr || 'هل لديك مشروع في ذهنك؟ نحن مستعدون للمساعدة.'
    : content?.subtitle || "Have a project in mind? We're ready to help.";

  const btnText = isAr ? content?.btnTextAr || 'تواصل معنا' : content?.btnText || 'Contact Us';

  const goToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/${language}/contact`;
    }
  };

  return (
    <section id="partnership-cta" className="py-10 sm:py-12">
      <div className="section-shell">
        <div className="section-inner">
          <div className="bg-[#1f3161] rounded-[24px] py-14 sm:py-16 px-6 text-center">
            <h2 className="text-[24px] sm:text-[28px] font-extrabold text-white tracking-[-0.01em]">{title}</h2>
            <p className="mt-3 text-[15px] text-white/80">{subtitle}</p>
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={onOpenQuote || goToContact}
                className="btn-outline-light h-12 px-8 text-sm"
              >
                {btnText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
