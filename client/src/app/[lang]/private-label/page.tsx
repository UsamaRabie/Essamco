'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../context/LanguageContext';
import { Navbar } from '../../../components/Navbar';
import { ShowcaseFooter } from '../../../components/ShowcaseFooter';
import { ServiceQuoteForm } from '../../../components/ServiceQuoteForm';
import { GeneralQuoteModal } from '../../../components/GeneralQuoteModal';
import { fetchSiteContent } from '../../../lib/api';
import { SiteContent, ShowcaseCard } from '../../../types';
import { ArrowLeft, ArrowRight, ShieldCheck, ChevronRight, CheckCircle2, Factory, Sparkles, Beaker, Check } from 'lucide-react';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default function PrivateLabelListingPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const currentLang = resolvedParams.lang === 'en' ? 'en' : 'ar';
  const { language, setLanguage } = useLanguage();
  const isAr = currentLang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (language !== currentLang) {
      setLanguage(currentLang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLang]);

  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    fetchSiteContent().then((content) => {
      if (content) setSiteContent(content);
    });
  }, []);

  const pl = siteContent?.privateLabel as Record<string, string> | undefined;
  const t = (en?: string, ar?: string) => (isAr ? ar || en || '' : en || '');

  const defaultCards: ShowcaseCard[] = [
    {
      slug: 'custom-formulation',
      title: 'Custom Chemical Formulation & R&D',
      titleAr: 'تطوير وابتكار التركيبات الكيميائية المخصصة',
      shortDescription: 'Proprietary chemical engineering, fragrance matching, viscosity tuning, and active ingredient optimization.',
      shortDescriptionAr: 'هندسة كيميائية متقدمة، مطابقة العطور، ضبط درجات اللزوجة وتركيز المواد الفعالة بدقة.',
      description: 'Our in-house laboratory chemists work with your brand to formulate bespoke chemical cleaning, detailing, and disinfection products that outperform market benchmarks.',
      descriptionAr: 'يعمل فريق الكيميائيين في مختبرات عصامكو المتطورة لتطوير تركيبات كيميائية ومنظفات فريدة تفوق المنتجات المنافسة بأعلى جودة.',
      image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957471/ik7bffraodgy8yqreert.png',
      images: ['https://res.cloudinary.com/tyxw5abu/image/upload/v1796957471/ik7bffraodgy8yqreert.png', 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957443/keudbayj1iv1ldvagri4.jpg'],
      badge: 'R&D Lab',
      badgeAr: 'مختبر أبحاث',
      features: [
        'Full analytical laboratory with spectrophotometry and titration testing',
        'Proprietary active ingredient formulation tailored to target price points',
        'Accelerated stability, temperature, and shelf-life testing',
        'Complete intellectual property protection & non-disclosure agreements (NDA)',
      ],
      featuresAr: [
        'مختبر تحليلي مجهز بأحدث أجهزة قياس الطيف والمعايرة الدقيقة',
        'تركيبات حصرية مطورة لتلائم الفئة السعرية المستهدفة لعلامتك',
        'اختبارات الثبات المتسارع وفترات الصلاحية وتحمل درجات الحرارة',
        'حماية كاملة للملكية الفكرية واتفاقيات سرية المعلومات (NDA)',
      ],
    },
    {
      slug: 'branding-manufacturing',
      title: 'Your Branding, Our World-Class Manufacturing',
      titleAr: 'علامتك التجارية وهندستنا الصناعية المتطورة',
      shortDescription: 'Complete end-to-end OEM production: bottle design, professional labelling, and automated packaging.',
      shortDescriptionAr: 'تصنيع شامل من الألف إلى الياء: تصميم القوالب، طباعة الملصقات، وتعبئة وتغليف آلي.',
      description: 'Bring your product vision to life with Essamco contract manufacturing infrastructure. We handle raw material sourcing, automated blending in pharmaceutical-grade reactors, precision bottling, and packaging.',
      descriptionAr: 'حول فكرة منتجك إلى واقع ملموس مع البنية الصناعية الضخمة لعصامكو ومفاعلات الستانلس ستيل الآلية وخطوط التعبئة فائقة السرعة.',
      image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957470/jyzr1wxirq1csbajv0ec.png',
      images: ['https://res.cloudinary.com/tyxw5abu/image/upload/v1796957470/jyzr1wxirq1csbajv0ec.png', 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957442/jwi0jo0vooxoxgxs6brl.jpg'],
      badge: 'Turnkey OEM',
      badgeAr: 'تصنيع متكامل',
      features: [
        'High-speed automated bottling and labeling lines',
        'Capacity exceeding 50+ metric tons of chemical formulations daily',
        'Strict multi-stage batch quality control inspections',
        'Turnkey delivery directly to your central distribution warehouses',
      ],
      featuresAr: [
        'خطوط تعبئة وتوسيم آلية عالية السرعة والدقة',
        'طاقة إنتاجية تتجاوز 50 طناً يومياً تلبي أكبر الطلبيات',
        'فحص ومراقبة جودة متعدد المراحل لكل دفعة إنتاج',
        'تسليم جاهز ومباشر لمستودعات التوزيع المركزية الخاصة بك',
      ],
    },
    {
      slug: 'min-order-quantities',
      title: 'Flexible Minimum Order Quantities (MOQs)',
      titleAr: 'كميات طلب مرنة لدعم الشركات الناشئة والنمو',
      shortDescription: 'Scalable batch volumes enabling new brands to launch efficiently and expand progressively.',
      shortDescriptionAr: 'دفعات إنتاج مرنة تمكن العلامات الجديدة من الانطلاق وتتيح للشركات القائمة التوسع بسلاسة.',
      description: 'We believe in fostering entrepreneurship and agile brand development with tiered minimum order quantities (MOQs) allowing startup brands to test market demand and scale seamlessly.',
      descriptionAr: 'نؤمن بدعم رواد الأعمال وتوسيع العلامات التجارية الطموحة. نوفر كميات دنيا مرنة للطلبيات (MOQs) تتيح للعلامات الجديدة اختبار السوق والتوسع.',
      image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957492/e4bymxxpb7xdjfk7f420.png',
      images: ['https://res.cloudinary.com/tyxw5abu/image/upload/v1796957492/e4bymxxpb7xdjfk7f420.png', 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957444/jdkdwisumcxdyvr3hsuo.jpg'],
      badge: 'Agile Scale',
      badgeAr: 'مرونة كاملة',
      features: [
        'Accessible entry tier order volumes for initial product launches',
        'Fast re-order turnaround times to prevent stock-outs',
        'Scale-up path with progressively lower unit costs as volume rises',
        'Comprehensive guidance on regulatory registration and consumer packaging',
      ],
      featuresAr: [
        'كميات بداية ميسرة لاختبار السوق وإطلاق المنتجات الأولى',
        'سرعة عالية في إعادة الإنتاج والتوريد لتجنب نفاد المخزون',
        'تدرج في انخفاض تكلفة الوحدة مع زيادة أحجام الطلبيات',
        'استشارات قانونية وفنية لتسجيل المنتجات والحصول على التراخيص',
      ],
    },
  ];

  const cards: ShowcaseCard[] =
    siteContent?.privateLabel?.cards && siteContent.privateLabel.cards.length > 0
      ? siteContent.privateLabel.cards.map((c, i) => ({
          ...c,
          slug: c.slug || defaultCards[i]?.slug || `private-label-${i + 1}`,
          features: c.features || defaultCards[i]?.features || [],
          featuresAr: c.featuresAr || defaultCards[i]?.featuresAr || [],
        }))
      : defaultCards;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171a1e] selection:bg-[#1f3161] selection:text-white">
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />

      <main className="flex-1">
        {/* Hero Banner Header */}
        <section className="bg-[#fafaf8] pt-8 pb-10 sm:pb-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="mb-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#1f3161] px-5 text-[13px] text-white">
              <Link href={`/${currentLang}`} className="text-white/80 hover:text-white transition-colors">
                {t(pl?.breadcrumbHome, pl?.breadcrumbHomeAr)}
              </Link>
              <ChevronRight className={`w-4 h-4 text-white/60 ${isAr ? 'rotate-180' : ''}`} />
              <span className="font-semibold">{t(pl?.breadcrumbCurrent, pl?.breadcrumbCurrentAr)}</span>
            </nav>

            <div className="max-w-3xl text-start">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eef3f2] text-[#1f3161] border border-[#dbe4e8] text-xs font-bold mb-3.5">
                <Factory className="w-4 h-4 text-[#1f3161]" />
                <span>{t(pl?.heroEyebrow, pl?.heroEyebrowAr)}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171a1e] tracking-tight leading-tight">
                {t(pl?.heroTitle, pl?.heroTitleAr)}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#3c4653] leading-relaxed font-normal">
                {t(pl?.heroText, pl?.heroTextAr)}
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cards.map((card, idx) => {
              const title = isAr && card.titleAr ? card.titleAr : card.title;
              const shortDesc = isAr && card.shortDescriptionAr ? card.shortDescriptionAr : card.shortDescription || card.description;
              const features = isAr && card.featuresAr && card.featuresAr.length > 0 ? card.featuresAr : card.features || [];
              const badge = isAr && card.badgeAr ? card.badgeAr : card.badge;

              return (
                <div
                  key={idx}
                  className="rounded-[24px] bg-white border border-[#e7e8eb] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Card Image */}
                  <div className="relative w-full h-56 bg-[#1f3161] overflow-hidden">
                    <Image
                      src={card.image}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center group-hover:scale-108 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    {badge && (
                      <span className="absolute top-4 start-4 px-3 py-1 rounded-full bg-[#1f3161]/90 text-white text-xs font-bold shadow-md backdrop-blur-xs">
                        {badge}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between text-start">
                    <div>
                      <h2 className="text-xl font-bold text-[#171a1e] group-hover:text-[#1f3161] transition-colors leading-snug">
                        {title}
                      </h2>
                      {shortDesc && (
                        <p className="mt-2.5 text-xs sm:text-sm text-[#3c4653] leading-relaxed font-normal">
                          {shortDesc}
                        </p>
                      )}

                      {/* Features List */}
                      {features.length > 0 && (
                        <ul className="mt-4 space-y-2 pt-4 border-t border-[#eef0f2]">
                          {features.slice(0, 3).map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2 text-xs text-[#3c4653] font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Bottom CTA to Single Service Page */}
                    <div className="mt-6 pt-4 border-t border-[#eef0f2] flex items-center justify-between">
                      <Link
                        href={`/${currentLang}/private-label/${card.slug}`}
                        className="w-full py-3 rounded-full bg-[#1f3161] hover:bg-[#182747] text-white text-xs sm:text-sm font-bold text-center flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer"
                      >
                        <span>{t(pl?.detailsButton, pl?.detailsButtonAr)}</span>
                        <ArrowIcon className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Inquiry / Quote Request Form Section */}
        <section className="py-8 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceQuoteForm
            defaultSubject={t(pl?.formSubject, pl?.formSubjectAr)}
            itemType="privateLabel"
          />
        </section>
      </main>

      <ShowcaseFooter
        content={siteContent?.footerSettings}
        socialLinks={siteContent?.socialLinks}
      />

      <GeneralQuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
