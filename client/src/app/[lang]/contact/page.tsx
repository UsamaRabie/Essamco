'use client';

import React, { useState, useEffect, use } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { Navbar } from '../../../components/Navbar';
import { ShowcaseFooter } from '../../../components/ShowcaseFooter';
import { GeneralQuoteModal } from '../../../components/GeneralQuoteModal';
import { fetchSiteContent, submitContact, submitInquiry } from '../../../lib/api';
import { SiteContent } from '../../../types';
import { Phone, Mail, MapPin, CheckCircle2, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default function ContactPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const currentLang = resolvedParams.lang === 'en' ? 'en' : 'ar';
  const { language, setLanguage } = useLanguage();
  const isAr = currentLang === 'ar';
  const Chevron = isAr ? ChevronLeft : ChevronRight;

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

  const cp = siteContent?.contactPage;
  const t = (en?: string, ar?: string) => (isAr ? ar || en || '' : en || '');
  const contact = siteContent?.contactInfo;
  const phone = contact?.phone || '';
  const email = contact?.email || '';
  const address = (isAr ? contact?.addressAr : contact?.address) || '';
  // Fall back to a map of the stored address so the block is never empty when the
  // dashboard has no embed URL yet.
  const mapSrc =
    contact?.mapEmbedUrl ||
    (address ? `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=12&output=embed` : '');

  const [form, setForm] = useState({ fullName: '', email: '', phone: '', company: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setError(
        isAr
          ? cp?.requiredTextAr || 'يرجى إكمال الحقول المطلوبة.'
          : cp?.requiredText || 'Please fill in the required fields.'
      );
      return;
    }
    setSending(true);
    setError('');
    // The API stores the visitor under `name` and expects a subject; the page has
    // one field for the name and no subject box, so the subject names the page.
    const res = await submitContact({
      name: form.fullName,
      email: form.email,
      phone: form.phone,
      company: form.company,
      subject: isAr ? 'رسالة من صفحة التواصل' : 'Contact page message',
      source: 'contact-page',
      message: form.message,
    });
    setSending(false);
    if (res.success) {
      setSent(true);
      setForm({ fullName: '', email: '', phone: '', company: '', message: '' });
    } else {
      setError(res.message || (isAr ? cp?.errorTextAr || '' : cp?.errorText || ''));
    }
  };

  const inputClass =
    'w-full h-12 rounded-xl border border-[#e7e8eb] bg-white px-4 text-[15px] text-[#171a1e] placeholder:text-[#9ba0a6] focus:outline-none focus:border-[#1f3161]';

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf8]">
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="section-shell pt-6">
          <div className="section-inner">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1f3161] text-white text-[13px] px-5 h-11">
              <a href={`/${language}`} className="text-white/80 hover:text-white">
                {t(cp?.homeCrumb, cp?.homeCrumbAr)}
              </a>
              <Chevron className="w-4 h-4 text-white/60" />
              <span className="font-semibold">{t(cp?.currentCrumb, cp?.currentCrumbAr)}</span>
            </div>
          </div>
        </div>

        <section className="section-shell py-10">
          <div className="section-inner">
            <h1 className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.01em] text-[#171a1e]">
              {t(cp?.title, cp?.titleAr)}
            </h1>
            <p className="mt-2 text-[15px] text-[#3c4653]">
              {t(cp?.subtitle, cp?.subtitleAr)}
            </p>

            {/* Map */}
            <div className="mt-6 relative h-[220px] sm:h-[260px] rounded-[24px] overflow-hidden bg-[#f4efe5] border border-[#e7e8eb]">
              {mapSrc ? (
                <iframe
                  src={mapSrc}
                  title="map"
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#1f3161]">
                  <MapPin className="w-8 h-8" />
                  <span className="text-[15px] font-semibold text-center px-6">{address}</span>
                </div>
              )}
            </div>

            {/* Contact chips */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 shrink-0 rounded-full bg-[#1f3161] text-white flex items-center justify-center">
                  <Phone className="w-5 h-5" strokeWidth={2} />
                </span>
                <div className="text-start">
                  <p className="text-[13px] text-[#9ba0a6]">{t(cp?.phoneLabel, cp?.phoneLabelAr)}</p>
                  <a href={`tel:${phone.replace(/[^+0-9]/g, '')}`} className="phone-ltr text-[15px] font-medium text-[#171a1e]">
                    {phone || '—'}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 shrink-0 rounded-full bg-[#1f3161] text-white flex items-center justify-center">
                  <Mail className="w-5 h-5" strokeWidth={2} />
                </span>
                <div className="text-start">
                  <p className="text-[13px] text-[#9ba0a6]">{t(cp?.emailLabel, cp?.emailLabelAr)}</p>
                  <a href={`mailto:${email}`} className="text-[15px] font-medium text-[#171a1e]">
                    {email || '—'}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 shrink-0 rounded-full bg-[#1f3161] text-white flex items-center justify-center">
                  <MapPin className="w-5 h-5" strokeWidth={2} />
                </span>
                <div className="text-start">
                  <p className="text-[13px] text-[#9ba0a6]">{t(cp?.addressLabel, cp?.addressLabelAr)}</p>
                  <p className="text-[15px] font-medium text-[#171a1e]">{address || '—'}</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{t(cp?.nameLabel, cp?.nameLabelAr)}</label>
                  <input
                    className={inputClass}
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder={t(cp?.namePlaceholder, cp?.namePlaceholderAr)}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{t(cp?.emailFieldLabel, cp?.emailFieldLabelAr)}</label>
                  <input
                    type="email"
                    className={inputClass}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t(cp?.emailPlaceholder, cp?.emailPlaceholderAr)}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{t(cp?.phoneFieldLabel, cp?.phoneFieldLabelAr)}</label>
                  <input
                    type="tel"
                    className={inputClass}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={t(cp?.phonePlaceholder, cp?.phonePlaceholderAr)}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{t(cp?.companyLabel, cp?.companyLabelAr)}</label>
                  <input
                    className={inputClass}
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder={t(cp?.companyPlaceholder, cp?.companyPlaceholderAr)}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{t(cp?.messageLabel, cp?.messageLabelAr)}</label>
                <textarea
                  className="w-full rounded-xl border border-[#e7e8eb] bg-white px-4 py-3 text-[15px] text-[#171a1e] placeholder:text-[#9ba0a6] focus:outline-none focus:border-[#1f3161] min-h-[120px]"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t(cp?.messagePlaceholder, cp?.messagePlaceholderAr)}
                />
              </div>

              {error && <p className="mt-3 text-[13px] text-red-600">{error}</p>}
              {sent && (
                <p className="mt-3 inline-flex items-center gap-2 text-[13px] text-[#1f3161]">
                  <CheckCircle2 className="w-4 h-4" />
                  {t(cp?.successText, cp?.successTextAr)}
                </p>
              )}

              <button type="submit" disabled={sending} className="btn-navy mt-6 h-12 w-full text-sm disabled:opacity-70">
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {t(cp?.submitText, cp?.submitTextAr)}
              </button>
            </form>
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
