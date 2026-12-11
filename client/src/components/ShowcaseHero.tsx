'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SiteContent, HeroSlide } from '../types';

interface ShowcaseHeroProps {
  content?: SiteContent['hero'];
  slides?: HeroSlide[];
  onOpenQuote: () => void;
  onExploreProducts: () => void;
}

const defaultSlides: HeroSlide[] = [
  {
    id: 'slide-1',
    badge: 'Certified Chemical Excellence',
    badgeAr: 'تميز كيميائي معتمد',
    title: 'Quality you can certify.\nSupply you can count on.',
    titleAr: 'جودة يمكنك التأكد منها.\nإمداد يمكنك الاعتماد عليه.',
    subtitle:
      'Industrial detergents and disinfectants, engineered to ISO standards — from formulation to production line.',
    subtitleAr:
      'المنظفات والمطهرات الصناعية، المصممة وفقًا لمعايير ISO - من التركيبة إلى خط الإنتاج.',
    image: '/images/showcase/hero_scientist_clean.png',
    primaryBtnText: 'Explore Our Products',
    primaryBtnTextAr: 'استعرض منتجاتنا',
    primaryBtnLink: 'products',
    secondaryBtnText: 'Request a Quote',
    secondaryBtnTextAr: 'اطلب عرض سعر',
    secondaryBtnLink: 'quote',
  },
  {
    id: 'slide-2',
    badge: 'Healthcare & Hospital Bio-Security',
    badgeAr: 'الأمان الحيوي للمستشفيات والمنشآت الصحية',
    title: 'Medical-Grade Disinfection.\nMaximum Bio-Security.',
    titleAr: 'تطهير طبي معتمد.\nأعلى درجات الأمان الحيوي.',
    subtitle:
      'Certified quaternary and hospital disinfectants trusted by top healthcare facilities and institutions across Egypt.',
    subtitleAr:
      'مطهرات كواترناري ومحاليل تعقيم طبية معتمدة تثق بها كبرى المستشفيات والمنشآت الصحية في مصر.',
    image: '/images/categories/hospital.jpg',
    primaryBtnText: 'Institutional Solutions',
    primaryBtnTextAr: 'الحلول المؤسسية',
    primaryBtnLink: 'institutional',
    secondaryBtnText: 'Request Quotation',
    secondaryBtnTextAr: 'طلب تسعير جملة',
    secondaryBtnLink: 'quote',
  },
  {
    id: 'slide-3',
    badge: 'Heavy Industry & Fleet Operations',
    badgeAr: 'الصناعات الثقيلة وأساطيل النقل',
    title: 'Heavy-Duty Chemical Power.\nUncompromising Performance.',
    titleAr: 'قوة كيميائية فائقة للصناعات الشاقة.\nأداء بلا مساومة.',
    subtitle:
      'Specialized engine degreasers, high-foam snow car shampoos, and industrial scale removers for heavy operations.',
    subtitleAr:
      'مزيلات شحوم المحركات، شامبوهات رغوية فائقة للسيارات، ومذيبات ترسبات صناعية للمصانع والورش الكبرى.',
    image: '/images/categories/car-care.jpg',
    primaryBtnText: 'Explore Heavy Formulations',
    primaryBtnTextAr: 'استكشف المنظفات الشاقة',
    primaryBtnLink: 'products',
    secondaryBtnText: 'Custom Formulation',
    secondaryBtnTextAr: 'طلب عينة خاصة',
    secondaryBtnLink: 'quote',
  },
  {
    id: 'slide-4',
    badge: 'Turnkey Contract Manufacturing',
    badgeAr: 'تصنيع كيميائي وتعبئة لحساب الغير',
    title: 'Your Brand, Powered by\nEssamco Chemical Engineering.',
    titleAr: 'علامتك التجارية بقوة\nالهندسة الكيميائية من عصامكو.',
    subtitle:
      'Turnkey private-label manufacturing, custom formulation, ISO-certified bottling, and regulatory licensing support.',
    subtitleAr:
      'تصنيع شامل لحساب الغير، تركيبات كيميائية مخصصة، تعبئة بمعايير الآيزو ودعم كامل للتراخيص والمطابقة.',
    image: '/images/showcase/branding_manufacturing.png',
    primaryBtnText: 'Private Label Services',
    primaryBtnTextAr: 'خدمات التصنيع للغير',
    primaryBtnLink: 'private-label',
    secondaryBtnText: 'Partner With Us',
    secondaryBtnTextAr: 'شراكة التصنيع',
    secondaryBtnLink: 'quote',
  },
];

export const ShowcaseHero: React.FC<ShowcaseHeroProps> = ({
  content,
  slides,
  onOpenQuote,
  onExploreProducts,
}) => {
  const { language } = useLanguage();
  const router = useRouter();
  const isAr = language === 'ar';

  const slidesList: HeroSlide[] =
    slides && slides.length > 0
      ? slides
      : content
      ? [
          {
            id: 'slide-main',
            title: content.title || defaultSlides[0].title,
            titleAr: content.titleAr || defaultSlides[0].titleAr,
            subtitle: content.subtitle || defaultSlides[0].subtitle,
            subtitleAr: content.subtitleAr || defaultSlides[0].subtitleAr,
            image: content.image || defaultSlides[0].image,
            primaryBtnText: content.primaryBtnText || defaultSlides[0].primaryBtnText,
            primaryBtnTextAr: content.primaryBtnTextAr || defaultSlides[0].primaryBtnTextAr,
            primaryBtnLink: 'products',
            secondaryBtnText: content.secondaryBtnText || defaultSlides[0].secondaryBtnText,
            secondaryBtnTextAr: content.secondaryBtnTextAr || defaultSlides[0].secondaryBtnTextAr,
            secondaryBtnLink: 'quote',
          },
          ...defaultSlides.slice(1),
        ]
      : defaultSlides;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (slidesList.length <= 1) return;
    const timer = setInterval(() => {
      handleNextSlide();
    }, 10000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide, slidesList.length]);

  const goToSlide = useCallback(
    (index: number) => {
      if (index === currentSlide) return;
      setIsTransitioning(true);
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 450);
    },
    [currentSlide]
  );

  const handleNextSlide = useCallback(() => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slidesList.length);
    setTimeout(() => setIsTransitioning(false), 450);
  }, [slidesList.length]);

  const handlePrevSlide = useCallback(() => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slidesList.length) % slidesList.length);
    setTimeout(() => setIsTransitioning(false), 450);
  }, [slidesList.length]);

  const activeSlide = slidesList[currentSlide] || slidesList[0];

  const title = isAr
    ? activeSlide.titleAr || activeSlide.title
    : activeSlide.title || activeSlide.titleAr;

  const subtitle = isAr
    ? activeSlide.subtitleAr || activeSlide.subtitle
    : activeSlide.subtitle || activeSlide.subtitleAr;

  const primaryBtn = isAr
    ? activeSlide.primaryBtnTextAr || 'استعرض منتجاتنا'
    : activeSlide.primaryBtnText || 'Explore Our Products';

  const secondaryBtn = isAr
    ? activeSlide.secondaryBtnTextAr || 'اطلب عرض سعر'
    : activeSlide.secondaryBtnText || 'Request a Quote';

  const heroImage = activeSlide.image || '/images/showcase/hero_scientist_clean.png';
  const titleLines = (title || '').split('\n');

  const handlePrimaryClick = () => {
    if (activeSlide.primaryBtnLink === 'institutional') {
      router.push(`/${language}/institutional`);
    } else if (activeSlide.primaryBtnLink === 'private-label') {
      router.push(`/${language}/private-label`);
    } else if (activeSlide.primaryBtnLink === 'products') {
      router.push(`/${language}/products`);
    } else {
      onExploreProducts();
    }
  };

  const handleSecondaryClick = () => {
    if (activeSlide.secondaryBtnLink === 'quote' || !activeSlide.secondaryBtnLink) {
      onOpenQuote();
    } else {
      router.push(`/${language}/${activeSlide.secondaryBtnLink}`);
    }
  };

  return (
    <section id="hero" className="section-shell pt-6 sm:pt-8">
      <div className="section-inner">
        {/* Hero card: one image-filled rounded card, text over a soft white wash */}
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#dfe7ea]">
          {/* Background image */}
          <div className="absolute inset-0">
            <Image
              key={`img-${currentSlide}`}
              src={heroImage}
              alt={title || 'Essamco'}
              fill
              sizes="(max-width: 1024px) 100vw, 1296px"
              className={`object-cover object-center transition-opacity duration-500 ${
                isTransitioning ? 'opacity-70' : 'opacity-100'
              }`}
              priority
            />
          </div>

          {/* White wash behind the copy, mirrored for RTL */}
          <div className="absolute inset-0 hero-wash pointer-events-none" />

          {/* Copy */}
          <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-[88px]">
            <div
              className={`max-w-[640px] transition-all duration-500 ${
                isTransitioning ? 'opacity-0 translate-y-1' : 'opacity-100 translate-y-0'
              }`}
            >
              <h1 className="text-[30px] sm:text-[40px] lg:text-[56px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171a1e]">
                {titleLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              <p className="mt-4 sm:mt-6 text-[15px] sm:text-[17px] lg:text-[20px] leading-[1.55] text-[#3c4653] max-w-[540px]">
                {subtitle}
              </p>

              <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={handlePrimaryClick}
                  className="btn-navy h-[52px] sm:h-[56px] px-7 sm:px-9 text-[15px]"
                >
                  {primaryBtn}
                </button>
                <button
                  type="button"
                  onClick={handleSecondaryClick}
                  className="btn-outline bg-white/80 h-[52px] sm:h-[56px] px-7 sm:px-9 text-[15px] backdrop-blur-sm"
                >
                  {secondaryBtn}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel controls under the card */}
        <div dir="ltr" className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="Previous Slide"
            className="w-[52px] h-[52px] rounded-full bg-[#f1f2f4] hover:bg-[#e7e8eb] text-[#9ba0a6] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.75} />
          </button>

          <div className="flex items-center gap-2">
            {slidesList.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  i === currentSlide ? 'w-9 h-3 bg-[#1f3161]' : 'w-3 h-3 bg-[#c9cdd2] hover:bg-[#9ba0a6]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="Next Slide"
            className="w-[52px] h-[52px] rounded-full bg-[#1f3161] hover:bg-[#182747] text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
};
