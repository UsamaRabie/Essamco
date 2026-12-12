'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { SiteContent, SiteSocialLinks } from '../types';
import { subscribeNewsletter } from '../lib/api';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SocialIcon } from './SocialIcon';
import { whatsappHref } from '../lib/whatsapp';

interface ShowcaseFooterProps {
  content?: SiteContent['footerSettings'];
  branding?: SiteContent['branding'];
  socialLinks?: SiteSocialLinks;
  contact?: SiteContent['contactInfo'];
  onOpenAdmin?: () => void;
}

export const ShowcaseFooter: React.FC<ShowcaseFooterProps> = ({
  content,
  branding,
  socialLinks,
  contact,
  onOpenAdmin,
}) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [email, setEmail] = useState('');
  const [subscribeState, setSubscribeState] = useState<'idle' | 'done' | 'error'>('idle');

  const tagline = isAr
    ? content?.taglineAr || 'تصنيع حلول كيميائية موثوقة منذ عام 1997.'
    : content?.tagline || 'Manufacturing trusted chemical solutions since 1997.';

  const newsletterTitle = isAr
    ? content?.newsletterTitleAr || 'اشترك في النشرة البريدية'
    : content?.newsletterTitle || 'Subscribe to Newsletter';

  const copyright = isAr
    ? content?.copyrightAr || '© جميع الحقوق محفوظة لشركة عصامكو 2026'
    : content?.copyright || '© Copyright 2026, All Rights Reserved by Essamco';

  const phone = contact?.phone?.trim() || '';
  const contactEmail = contact?.email?.trim() || '';
  const address = (isAr ? contact?.addressAr : contact?.address)?.trim() || '';

  // One number decides every WhatsApp link on the site; see lib/whatsapp.
  const whatsappUrl = whatsappHref({ contactInfo: contact });

  const socials = [
    // The WhatsApp number is a site-wide setting, so it leads the row when set.
    ...(whatsappUrl ? [{ url: whatsappUrl, label: 'WhatsApp', icon: 'whatsapp' as const }] : []),
    { url: socialLinks?.facebook, label: 'Facebook', icon: 'facebook' as const },
    { url: socialLinks?.twitter, label: 'Twitter', icon: 'twitter' as const },
    { url: socialLinks?.linkedin, label: 'LinkedIn', icon: 'linkedin' as const },
    { url: socialLinks?.instagram, label: 'Instagram', icon: 'instagram' as const },
    { url: socialLinks?.youtube, label: 'YouTube', icon: 'youtube' as const },
    // A client may well have a TikTok, so it is a real option, not a leftover field.
    { url: socialLinks?.tiktok, label: 'TikTok', icon: 'tiktok' as const },
  ].filter((s) => s.url && s.url.trim());

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const ok = await subscribeNewsletter(email);
    setSubscribeState(ok ? 'done' : 'error');
    if (ok) {
      setEmail('');
      setTimeout(() => setSubscribeState('idle'), 4000);
    }
  };

  // Footer links come from the dashboard. Seeded hrefs are written against /en, so the
  // current language is swapped in at render time.
  const footerLinks = (content?.links && content.links.length ? content.links : []).map((link) => ({
    label: (isAr ? link.labelAr || link.label : link.label) || '',
    href: (link.href || '/').replace(/^\/(en|ar)(?=\/|$)/, `/${language}`),
  }));

  const linkCols = [
    footerLinks.slice(0, Math.ceil(footerLinks.length / 2)),
    footerLinks.slice(Math.ceil(footerLinks.length / 2)),
  ].filter((col) => col.length > 0);

  const newsletterPlaceholder =
    (isAr ? content?.newsletterPlaceholderAr : content?.newsletterPlaceholder)?.trim() ||
    (isAr ? 'أدخل بريدك الإلكتروني' : 'Enter email address');
  const newsletterBtn =
    (isAr ? content?.newsletterBtnAr : content?.newsletterBtn)?.trim() || (isAr ? 'اشترك' : 'Join');
  const newsletterDone =
    (isAr ? content?.newsletterDoneAr : content?.newsletterDone)?.trim() ||
    (isAr ? 'تم تسجيل بريدك، شكرًا لك.' : 'Thanks, your email is saved.');
  const newsletterError =
    (isAr ? content?.newsletterErrorAr : content?.newsletterError)?.trim() ||
    (isAr ? 'تعذر حفظ بريدك، يرجى المحاولة مرة أخرى.' : 'We could not save that address. Please try again.');

  const logo =
    branding?.logo?.trim() ||
    'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957444/npnsojojbdx9vfkkuchg.png';
  const logoAlt =
    (isAr ? branding?.logoAltAr : branding?.logoAlt)?.trim() || 'ESSAMCO International Chemicals Co.';

  return (
    <footer className="bg-[#eef3f2] pt-14 pb-6">
      <div className="section-shell">
        <div className="section-inner">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
            {/* Brand + contact */}
            <div className="md:col-span-5 text-start">
              <div className="relative w-[168px] h-[64px]">
                <Image
                  src={logo}
                  alt={logoAlt}
                  fill
                  className="object-contain object-left rtl:object-right"
                />
              </div>

              <p className="mt-4 text-[13px] leading-relaxed text-[#3c4653] max-w-[280px]">{tagline}</p>

              <ul className="mt-4 space-y-2 text-[13px] text-[#3c4653]">
                {phone && (
                  <li className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#1f3161] shrink-0" strokeWidth={2} />
                    <a href={`tel:${phone.replace(/[^+0-9]/g, '')}`} className="phone-ltr hover:text-[#1f3161]">
                      {phone}
                    </a>
                  </li>
                )}
                {contactEmail && (
                  <li className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#1f3161] shrink-0" strokeWidth={2} />
                    <a href={`mailto:${contactEmail}`} className="hover:text-[#1f3161]">
                      {contactEmail}
                    </a>
                  </li>
                )}
                {address && (
                  <li className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#1f3161] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{address}</span>
                  </li>
                )}
              </ul>

              {socials.length > 0 && (
                <div className="mt-5 flex items-center gap-2.5">
                  {socials.map(({ url, label, icon }) => (
                    <a
                      key={label}
                      href={url as string}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="w-8 h-8 rounded-full bg-[#1f3161] text-white flex items-center justify-center hover:bg-[#182747] transition-colors"
                    >
                      <SocialIcon name={icon} className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Links */}
            <div className="md:col-span-4 grid grid-cols-2 gap-6 text-start">
              {linkCols.map((col, i) => (
                <ul key={i} className="space-y-3">
                  {col.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-[14px] text-[#3c4653] hover:text-[#1f3161] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>

            {/* Newsletter */}
            <div className="md:col-span-3 text-start">
              <h3 className="text-[15px] font-semibold text-[#171a1e]">{newsletterTitle}</h3>
              <form onSubmit={handleSubscribe} className="mt-3 flex items-stretch">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletterPlaceholder}
                  className="min-w-0 flex-1 h-11 px-3 rounded-s-lg bg-white border border-[#e7e8eb] text-[13px] text-[#171a1e] placeholder:text-[#9ba0a6] focus:outline-none focus:border-[#1f3161]"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-e-lg bg-[#1f3161] hover:bg-[#182747] text-white text-[13px] font-semibold transition-colors"
                >
                  {newsletterBtn}
                </button>
              </form>
              {subscribeState === 'done' && (
                <p className="mt-2 text-[12px] text-[#1f3161]">
                  {newsletterDone}
                </p>
              )}
              {subscribeState === 'error' && (
                <p className="mt-2 text-[12px] text-[#b42318]">
                  {newsletterError}
                </p>
              )}
            </div>
          </div>

          <div className="mt-10 border-t border-[#dde5e3] pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[12px] text-[#7b8288]">{copyright}</p>
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-[11px] text-[#9ba0a6] hover:text-[#1f3161] transition-colors"
              >
                {isAr ? 'لوحة التحكم' : 'Admin'}
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
