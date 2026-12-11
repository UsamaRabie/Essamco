'use client';

import React, { useState, useEffect, use } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { Navbar } from '../../../components/Navbar';
import { ShowcaseFooter } from '../../../components/ShowcaseFooter';
import { GeneralQuoteModal } from '../../../components/GeneralQuoteModal';
import { fetchSiteContent, submitInquiry } from '../../../lib/api';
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
      setError(isAr ? 'يرجى إكمال الحقول المطلوبة.' : 'Please fill in the required fields.');
      return;
    }
    setSending(true);
    setError('');
    const res = await submitInquiry({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      company: form.company,
      message: form.message,
      productName: isAr ? 'تواصل من صفحة اتصل بنا' : 'Contact page message',
    });
    setSending(false);
    if (res.success) {
      setSent(true);
      setForm({ fullName: '', email: '', phone: '', company: '', message: '' });
    } else {
      setError(res.message || (isAr ? 'تعذر إرسال الرسالة.' : 'Could not send your message.'));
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
                {isAr ? 'الرئيسية' : 'Home'}
              </a>
              <Chevron className="w-4 h-4 text-white/60" />
              <span className="font-semibold">{isAr ? 'تواصل معنا' : 'Contact Us'}</span>
            </div>
          </div>
        </div>

        <section className="section-shell py-10">
          <div className="section-inner">
            <h1 className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.01em] text-[#171a1e]">
              {isAr ? 'جاهز لمناقشة شراكة توريد' : 'Ready to discuss a supply partnership'}
            </h1>
            <p className="mt-2 text-[15px] text-[#3c4653]">
              {isAr ? 'هل لديك مشروع في ذهنك؟ نحن مستعدون للمساعدة.' : "Have a project in mind? We're ready to help."}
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
                  <p className="text-[13px] text-[#9ba0a6]">{isAr ? 'الهاتف' : 'Phone'}</p>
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
                  <p className="text-[13px] text-[#9ba0a6]">{isAr ? 'البريد الإلكتروني' : 'Email'}</p>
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
                  <p className="text-[13px] text-[#9ba0a6]">{isAr ? 'العنوان' : 'Address'}</p>
                  <p className="text-[15px] font-medium text-[#171a1e]">{address || '—'}</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{isAr ? 'الاسم بالكامل' : 'Full Name'}</label>
                  <input
                    className={inputClass}
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder={isAr ? 'مثال: أحمد مصطفى' : 'e.g. Ahmed Mostafa'}
                    required
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{isAr ? 'البريد الإلكتروني' : 'Email Address'}</label>
                  <input
                    type="email"
                    className={inputClass}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{isAr ? 'رقم الهاتف' : 'Phone Number'}</label>
                  <input
                    type="tel"
                    className={inputClass}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+20 100 000 0000"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{isAr ? 'اسم الشركة' : 'Company Name'}</label>
                  <input
                    className={inputClass}
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder={isAr ? 'مثال: مجموعة فنادق النيل' : 'e.g. Nile Hotels Group'}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-[13px] font-medium text-[#171a1e] mb-1.5">{isAr ? 'رسالتك' : 'Message'}</label>
                <textarea
                  className="w-full rounded-xl border border-[#e7e8eb] bg-white px-4 py-3 text-[15px] text-[#171a1e] placeholder:text-[#9ba0a6] focus:outline-none focus:border-[#1f3161] min-h-[120px]"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={
                    isAr
                      ? 'أخبرنا بما تحتاجه — نوع المنتج، الكمية، أو أي تفاصيل تساعدنا في تجهيز عرض السعر.'
                      : 'Tell us what you need — product type, quantity, or any details that help us prepare your quote.'
                  }
                  required
                />
              </div>

              {error && <p className="mt-3 text-[13px] text-red-600">{error}</p>}
              {sent && (
                <p className="mt-3 inline-flex items-center gap-2 text-[13px] text-[#1f3161]">
                  <CheckCircle2 className="w-4 h-4" />
                  {isAr ? 'شكرًا لك — تم استلام طلبك وسيتواصل معك فريقنا قريبًا.' : 'Thank you — your request has been received. Our team will get back to you shortly.'}
                </p>
              )}

              <button type="submit" disabled={sending} className="btn-navy mt-6 h-12 w-full text-sm disabled:opacity-70">
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {isAr ? 'إرسال الطلب' : 'Send Request'}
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
