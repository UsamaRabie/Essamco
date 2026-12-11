'use client';

import React from 'react';
import { SiteContent } from '../../../types';

interface ContactTabProps {
  siteContentData: SiteContent;
  setSiteContentData: React.Dispatch<React.SetStateAction<SiteContent | null>>;
}

/** Every word on the contact page, in both languages. */
const FIELDS: Array<[keyof NonNullable<SiteContent['contactPage']>, string]> = [
  ['title', 'العنوان الرئيسي'],
  ['subtitle', 'السطر تحت العنوان'],
  ['homeCrumb', 'مسار التصفح: الرئيسية'],
  ['currentCrumb', 'مسار التصفح: الصفحة الحالية'],
  ['phoneLabel', 'عنوان الهاتف'],
  ['emailLabel', 'عنوان البريد'],
  ['addressLabel', 'عنوان العنوان'],
  ['nameLabel', 'حقل: الاسم'],
  ['namePlaceholder', 'مثال الاسم'],
  ['emailFieldLabel', 'حقل: البريد الإلكتروني'],
  ['emailPlaceholder', 'مثال البريد'],
  ['phoneFieldLabel', 'حقل: الهاتف'],
  ['phonePlaceholder', 'مثال الهاتف'],
  ['companyLabel', 'حقل: الشركة'],
  ['companyPlaceholder', 'مثال الشركة'],
  ['messageLabel', 'حقل: الرسالة'],
  ['messagePlaceholder', 'مثال الرسالة'],
  ['submitText', 'زر الإرسال'],
  ['successText', 'رسالة النجاح'],
  ['errorText', 'رسالة الخطأ'],
  ['requiredText', 'رسالة الحقول الناقصة'],
];

export default function ContactTab({ siteContentData, setSiteContentData }: ContactTabProps) {
  const cp = siteContentData.contactPage;
  if (!cp) return null;

  const set = (patch: Record<string, string>) =>
    setSiteContentData({
      ...siteContentData,
      contactPage: { ...cp, ...patch },
    });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-5">
        <div className="border-b border-[#eef0f2] pb-4">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">صفحة اتصل بنا (Contact)</h3>
          <p className="text-xs text-[#6b7480] mt-0.5">
            كل نص في الصفحة، بالعربية والإنجليزية. أرقام الهاتف والبريد والعنوان في تبويب بيانات التواصل.
          </p>
        </div>

        <div className="space-y-4">
          {FIELDS.map(([key, label]) => {
            const arKey = `${String(key)}Ar` as keyof typeof cp;
            const long = String(key).includes('Placeholder') || key === 'subtitle' || String(key).includes('Text');
            return (
              <div key={String(key)} className="rounded-xl border border-[#eef0f2] p-4">
                <p className="text-xs font-bold text-[#1f3161] mb-2">{label}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">عربي</label>
                    {long ? (
                      <textarea
                        rows={2}
                        dir="rtl"
                        value={(cp[arKey] as string) || ''}
                        onChange={(e) => set({ [String(arKey)]: e.target.value })}
                        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                      />
                    ) : (
                      <input
                        type="text"
                        dir="rtl"
                        value={(cp[arKey] as string) || ''}
                        onChange={(e) => set({ [String(arKey)]: e.target.value })}
                        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                      />
                    )}
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">English</label>
                    {long ? (
                      <textarea
                        rows={2}
                        value={(cp[key] as string) || ''}
                        onChange={(e) => set({ [String(key)]: e.target.value })}
                        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                      />
                    ) : (
                      <input
                        type="text"
                        value={(cp[key] as string) || ''}
                        onChange={(e) => set({ [String(key)]: e.target.value })}
                        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
