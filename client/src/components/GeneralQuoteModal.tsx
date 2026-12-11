'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { submitInquiry } from '../lib/api';
import { getSiteContentOnce } from '../lib/siteContentOnce';
import { SiteContent } from '../types';
import { X, Send, CheckCircle2, ShieldAlert, Beaker, Building, Mail, Phone, User, ChevronDown } from 'lucide-react';

interface QuoteProduct {
  id?: string;
  name: string;
  nameAr?: string;
}

interface GeneralQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Set when the quote was opened from a product page, so the record names the product. */
  product?: QuoteProduct | null;
}

const FALLBACK_SECTORS = [
  { value: 'Hospital & Healthcare Disinfection', label: 'Hospital & Healthcare Disinfection', labelAr: 'تطهير المستشفيات والرعاية الصحية' },
  { value: 'Car Care & Automotive Wash', label: 'Car Care & Automotive Wash', labelAr: 'العناية بالسيارات وغسيل المركبات' },
  { value: 'Facility & Hotel Housekeeping', label: 'Facility & Hotel Housekeeping', labelAr: 'تدبير المنشآت والفنادق' },
  { value: 'Commercial & Industrial Laundry', label: 'Commercial & Industrial Laundry', labelAr: 'المغاسل التجارية والصناعية' },
  { value: 'Heavy Industrial Degreasing', label: 'Heavy Industrial Degreasing', labelAr: 'إزالة الشحوم الصناعية الثقيلة' },
  { value: 'Private Label OEM Contract', label: 'Private Label OEM Contract', labelAr: 'عقد تصنيع للغير بعلامة خاصة' },
];

export const GeneralQuoteModal: React.FC<GeneralQuoteModalProps> = ({ isOpen, onClose, product = null }) => {
  const { t, language, direction } = useLanguage();
  const pathname = usePathname() || '/';
  // Every string in this form comes from the dashboard, so a fresh install has
  // no English baked into the component and Arabic is not a second code path.
  const [content, setContent] = useState<SiteContent['quoteForm'] | null>(null);
  useEffect(() => {
    if (!isOpen || content) return;
    getSiteContentOnce(pathname).then((c) => setContent((c?.quoteForm as SiteContent['quoteForm']) || null));
  }, [isOpen, content, pathname]);
  const isAr = language === 'ar';
  const q = (en: string, ar: string) => (isAr ? ar || en : en || ar);
  const sectors = content?.sectors?.length ? content.sectors : FALLBACK_SECTORS;
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [sectorOpen, setSectorOpen] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    sector: '',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage('');
    if (!formData.sector) {
      setSubmitting(false);
      setErrorMessage(isAr ? 'يرجى اختيار قطاع التطبيق.' : 'Please choose the application sector.');
      return;
    }

    const productName = product ? (language === 'ar' ? product.nameAr || product.name : product.name) : '';
    const res = await submitInquiry({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      productId: product?.id,
      productName: productName || `Sector Inquiry: ${formData.sector}`,
      sector: formData.sector,
      message:
        formData.message ||
        (productName
          ? `Quote request for ${productName} — ${formData.sector}`
          : `Wholesale / custom formulation inquiry for ${formData.sector}`),
    });

    setSubmitting(false);
    if (res.success) {
      setSubmitted(true);
    } else {
      setErrorMessage(res.message || q(content?.errorText || 'Could not send your quote request. Please try again.', content?.errorTextAr || ''));
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-[24px] shadow-2xl overflow-hidden border border-[#e7e8eb] my-8 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 p-6 sm:p-7 text-white flex justify-between items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800/80 text-sky-300 text-xs font-bold mb-2">
              <Beaker className="w-3.5 h-3.5" />
              <span>{q(content?.badge || 'Commercial Quotation Desk', content?.badgeAr || '')}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              {q(content?.title || t('nav.requestQuote'), content?.titleAr || '')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md">
              {q(
                content?.subtitle ||
                  'Request tailored bulk chemical formulations, institutional pricing, or OEM contract manufacturing directly from our plant.',
                content?.subtitleAr || ''
              )}
            </p>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-[#171a1e]">
                {q(content?.successTitle || 'Quotation Request Received!', content?.successTitleAr || '')}
              </h3>
              <p className="text-sm text-[#3c4653] max-w-md mx-auto leading-relaxed">
                {(() => {
                  const body = q(
                    content?.successBody ||
                      'Thank you, {name}. Our senior chemical account managers have received your specs and will dispatch technical documentation and commercial quotation to {email} within 24 business hours.',
                    content?.successBodyAr || ''
                  );
                  return body.split(/(\{name\}|\{email\})/g).map((part, i) => {
                    if (part === '{name}')
                      return (
                        <strong key={i} className="text-[#171a1e]">
                          {formData.fullName}
                        </strong>
                      );
                    if (part === '{email}')
                      return (
                        <strong key={i} className="text-[#171a1e]">
                          {formData.email}
                        </strong>
                      );
                    return <React.Fragment key={i}>{part}</React.Fragment>;
                  });
                })()}
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                type="button"
                className="mt-6 px-6 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm rounded-xl shadow-sm"
              >
                {q(content?.successClose || 'Return to Website', content?.successCloseAr || '')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#3c4653] mb-1">
                  {q(content?.nameLabel || t('contact.name'), content?.nameLabelAr || '')} *
                </label>
                <div className="relative">
                  <User className={`w-4 h-4 text-[#9ba0a6] absolute top-1/2 -translate-y-1/2 ${direction === 'rtl' ? 'right-3' : 'left-3'}`} />
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={q(content?.namePlaceholder || 'Contact Person Full Name', content?.namePlaceholderAr || '')}
                    className={`w-full py-2.5 bg-[#fafaf8] rounded-xl border border-[#e7e8eb] text-xs focus:ring-2 focus:ring-blue-600 focus:bg-white focus:outline-none transition-all ${
                      direction === 'rtl' ? 'pr-9 pl-3' : 'pl-9 pr-3'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">
                    {q(content?.emailLabel || t('contact.email'), content?.emailLabelAr || '')} *
                  </label>
                  <div className="relative">
                    <Mail className={`w-4 h-4 text-[#9ba0a6] absolute top-1/2 -translate-y-1/2 ${direction === 'rtl' ? 'right-3' : 'left-3'}`} />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="purchasing@company.com"
                      className={`w-full py-2.5 bg-[#fafaf8] rounded-xl border border-[#e7e8eb] text-xs focus:ring-2 focus:ring-blue-600 focus:bg-white focus:outline-none transition-all ${
                        direction === 'rtl' ? 'pr-9 pl-3' : 'pl-9 pr-3'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">
                    {q(content?.phoneLabel || t('contact.phone'), content?.phoneLabelAr || '')} *
                  </label>
                  <div className="relative">
                    <Phone className={`w-4 h-4 text-[#9ba0a6] absolute top-1/2 -translate-y-1/2 ${direction === 'rtl' ? 'right-3' : 'left-3'}`} />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+20 100 000 0000"
                      dir="ltr"
                      className={`phone-number w-full py-2.5 bg-[#fafaf8] rounded-xl border border-[#e7e8eb] text-xs focus:ring-2 focus:ring-blue-600 focus:bg-white focus:outline-none transition-all text-start ${
                        direction === 'rtl' ? 'pr-9 pl-3' : 'pl-9 pr-3'
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">
                    {q(content?.companyLabel || t('contact.company'), content?.companyLabelAr || '')}
                  </label>
                  <div className="relative">
                    <Building className={`w-4 h-4 text-[#9ba0a6] absolute top-1/2 -translate-y-1/2 ${direction === 'rtl' ? 'right-3' : 'left-3'}`} />
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder={q(content?.companyPlaceholder || 'Hospital, Hotel, Fleet, Factory', content?.companyPlaceholderAr || '')}
                      className={`w-full py-2.5 bg-[#fafaf8] rounded-xl border border-[#e7e8eb] text-xs focus:ring-2 focus:ring-blue-600 focus:bg-white focus:outline-none transition-all ${
                        direction === 'rtl' ? 'pr-9 pl-3' : 'pl-9 pr-3'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">
                    {q(content?.sectorLabel || 'Application Sector', content?.sectorLabelAr || '')}
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setSectorOpen((v) => !v)}
                      aria-haspopup="listbox"
                      aria-expanded={sectorOpen}
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#e7e8eb] bg-[#fafaf8] px-3 py-2.5 text-start text-xs font-medium transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <span className={formData.sector ? '' : 'text-[#9ba0a6]'}>
                        {formData.sector
                          ? q(
                              sectors.find((x) => x.value === formData.sector)?.label || formData.sector,
                              sectors.find((x) => x.value === formData.sector)?.labelAr || ''
                            )
                          : q(content?.sectorPlaceholder || 'Select the application sector', content?.sectorPlaceholderAr || '')}
                      </span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-[#9ba0a6] transition-transform ${sectorOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {sectorOpen && (
                      <ul
                        role="listbox"
                        className="absolute z-30 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-[#e7e8eb] bg-white py-1 shadow-[0_18px_36px_rgba(16,24,40,0.14)]"
                      >
                        {sectors.map((sec) => (
                          <li key={sec.value} role="option" aria-selected={formData.sector === sec.value}>
                            <button
                              type="button"
                              onClick={() => {
                                setFormData({ ...formData, sector: sec.value });
                                setSectorOpen(false);
                              }}
                              className={`block w-full px-3 py-2 text-start text-xs transition-colors hover:bg-[#eef3f2] ${
                                formData.sector === sec.value ? 'bg-[#eef3f2] font-bold text-[#1f3161]' : 'text-[#3c4653]'
                              }`}
                            >
                              {q(sec.label, sec.labelAr || '')}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3c4653] mb-1">
                  {q(content?.messageLabel || 'Required Quantity & Delivery Details', content?.messageLabelAr || '')}
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={q(
                    content?.messagePlaceholder ||
                      'Specify estimated monthly volume, delivery location, or custom chemical formulation requirements...',
                    content?.messagePlaceholderAr || ''
                  )}
                  className="w-full px-3.5 py-2.5 bg-[#fafaf8] rounded-xl border border-[#e7e8eb] text-xs focus:ring-2 focus:ring-blue-600 focus:bg-white focus:outline-none transition-all resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-700/20 hover:shadow-lg hover:shadow-blue-700/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-98"
                >
                  {submitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{q(content?.submit || t('modal.submitQuote'), content?.submitAr || '')}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
