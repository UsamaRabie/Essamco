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

const principles = [
  {
    title: 'Value of the Individual',
    titleAr: 'قيمة الفرد',
    desc: 'Success happens at every level — starting with the individual, our customers, suppliers, and teams.',
    descAr: 'النجاح يبدأ من الفرد: موظفينا، عملائنا، موردينا وفرق العمل، في كل مستوى.',
  },
  {
    title: 'Innovation & Progress',
    titleAr: 'الابتكار والتقدم',
    desc: 'We stay ahead through flexibility and continuous modernization in how we work.',
    descAr: 'نتقدم بالمرونة والتحديث المستمر في طريقة عملنا.',
  },
  {
    title: 'Product Quality',
    titleAr: 'جودة المنتج',
    desc: 'Commitment to quality through function, value, durability, and availability.',
    descAr: 'التزام بالجودة من خلال الفعالية والقيمة والمتانة والتوافر.',
  },
  {
    title: 'Efficiency & Practicality',
    titleAr: 'الكفاءة والعملية',
    desc: 'We deliver the best solutions as a core principle and service.',
    descAr: 'نقدم أفضل الحلول كمبدأ أساسي وخدمة.',
  },
  {
    title: 'Ethics & Equality',
    titleAr: 'الأخلاق والمساواة',
    desc: 'We hold ourselves to ethical standards with our employees, customers, and the wider community.',
    descAr: 'نلتزم بالمعايير الأخلاقية مع موظفينا وعملائنا والمجتمع.',
  },
  {
    title: 'Practical, Fast Solutions',
    titleAr: 'حلول عملية وسريعة',
    desc: 'Speed and practicality guide how we move and solve problems.',
    descAr: 'السرعة والعملية هما دليلنا في الحركة وحل المشكلات.',
  },
  {
    title: 'Leadership',
    titleAr: 'الريادة',
    desc: 'Making our company a leader in its field.',
    descAr: 'أن نجعل شركتنا رائدة في مجالها.',
  },
  {
    title: 'Precision',
    titleAr: 'الدقة',
    desc: 'Discipline and accuracy in every detail, delivered exactly on time.',
    descAr: 'انضباط ودقة في كل تفصيل، وفي الموعد تمامًا.',
  },
  {
    title: 'Achievement & Success',
    titleAr: 'الإنجاز والنجاح',
    desc: "We've built our success on professionalism and satisfaction at every level of our work.",
    descAr: 'بنينا نجاحنا على الاحترافية والرضا في كل مستوى من عملنا.',
  },
  {
    title: 'Work & Dedication',
    titleAr: 'العمل والتفاني',
    desc: 'We believe the key to success is hard work and genuine effort.',
    descAr: 'نؤمن أن مفتاح النجاح هو العمل الجاد والجهد الصادق.',
  },
];

export default function AboutPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const currentLang = resolvedParams.lang === 'en' ? 'en' : 'ar';
  const { language, setLanguage } = useLanguage();
  const isAr = currentLang === 'ar';

  useEffect(() => {
    if (language !== currentLang) setLanguage(currentLang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLang]);

  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    fetchSiteContent().then((content) => {
      if (content) setSiteContent(content);
    });
  }, []);

  const intro = isAr
    ? 'عصامكو — الشركة الدولية للكيماويات — شركة صناعية متعددة الأنشطة متخصصة في تصنيع المنتجات الكيميائية المتقدمة والمنظفات والمطهرات الصناعية. تأسست الشركة عام 1997 وفقًا لقانون الحوافز الاستثمارية رقم 8 لسنة 1997. ومع نمو الأعمال أنشأت عصامكو فرعًا إنتاجيًا جديدًا للمنظفات البودرة وغسول الجسم وبعض منتجات العناية الشخصية. وتبقى المنتجات عالية الجودة التي تُسلَّم في موعدها وبأسعار تنافسية هي العوامل الأساسية وراء النمو المستمر للشركة.'
    : 'Essamco — The International Company for Chemicals — is a multi-activity industrial manufacturer specializing in advanced chemical products, detergents, and industrial disinfectants. The company was founded in 1997 under Investment Incentives Law No. 8 of 1997. As the business grew, Essamco established a new production branch for powder laundry detergents, shower gel, and select personal care products. High-quality products delivered on schedule and at competitive prices remain the key factors behind the company\'s continuous growth.';

  const vision = isAr
    ? 'النمو والتوسع المستمر في مجالات نشاطنا يبقيان الهدف الأساسي للشركة.'
    : "Continuous growth and expansion across our fields of activity remain the company's core objective.";

  const mission = isAr
    ? 'أن نكون شركة رائدة في صناعة الكيماويات، ننتج منتجات مبتكرة ومتقدمة بأعلى جودة.'
    : 'To be a leading company in the chemical manufacturing industry, producing innovative, advanced products of the highest quality.';

  const isoBadges = [
    { name: 'ISO 9001', src: '/images/showcase/iso_9001.svg' },
    { name: 'ISO 14001:2015', src: '/images/showcase/iso_14001.svg' },
    { name: 'ISO 45001:2018', src: '/images/showcase/iso_45001.svg' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf8]">
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />

      <main className="flex-1">
        {/* Who we are */}
        <section className="section-shell pt-6 sm:pt-8">
          <div className="section-inner">
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#dfe7ea]">
              <div className="absolute inset-0">
                <Image
                  src="/images/facilities/factory-tanks.jpg"
                  alt={isAr ? 'مصنع عصامكو' : 'Essamco factory'}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1296px"
                  className="object-cover object-center"
                  priority
                />
              </div>
              <div className="absolute inset-0 about-wash" />
              <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-24 max-w-[900px]">
                <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.02em] text-[#171a1e]">
                  {isAr ? 'من نحن' : 'Who We Are'}
                </h1>
                <p className="mt-4 text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.7] text-[#3c4653]">{intro}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="section-shell py-10 sm:py-12">
          <div className="section-inner grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-[#1f3161] text-white p-7 sm:p-9">
              <p className="text-[15px] text-white/70">{isAr ? 'رؤيتنا' : 'our'}</p>
              <h2 className="text-[24px] sm:text-[28px] font-extrabold mt-1">{isAr ? 'الرؤية' : 'Vision'}</h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-white/85">{vision}</p>
            </div>
            <div className="rounded-[24px] bg-[#eef3f2] p-7 sm:p-9">
              <p className="text-[15px] text-[#9ba0a6]">{isAr ? 'رسالتنا' : 'our'}</p>
              <h2 className="text-[24px] sm:text-[28px] font-extrabold mt-1 text-[#171a1e]">{isAr ? 'الرسالة' : 'Mission'}</h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#3c4653]">{mission}</p>
            </div>
          </div>
        </section>

        {/* Certified standards */}
        <section className="section-shell pb-2">
          <div className="section-inner">
            <h2 className="section-title text-start">{isAr ? 'معايير معتمدة' : 'Certified Standards'}</h2>
            <p className="section-sub">{isAr ? 'أيزو 9001 · أيزو 14001 · أيزو 45001' : 'ISO 9001 · ISO 14001 · ISO 45001'}</p>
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
              <h2 className="section-title text-start">{isAr ? 'مبادئنا' : 'Our Principles'}</h2>
              <p className="section-sub">{isAr ? 'المبادئ التي توجه كل ما ننتجه.' : 'The principles that guide everything we manufacture.'}</p>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                {principles.map((p, idx) => {
                  const navy = idx % 2 === 0;
                  return (
                    <div
                      key={p.title}
                      className={`rounded-[20px] p-6 ${navy ? 'bg-[#1f3161] text-white' : 'bg-[#eef3f2] text-[#171a1e]'}`}
                    >
                      <h3 className="text-[16px] font-bold">{isAr ? p.titleAr : p.title}</h3>
                      <p className={`mt-2 text-[14px] leading-[1.6] ${navy ? 'text-white/80' : 'text-[#3c4653]'}`}>
                        {isAr ? p.descAr : p.desc}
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
