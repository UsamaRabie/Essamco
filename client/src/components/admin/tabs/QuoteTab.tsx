'use client';

import React from 'react';
import { SiteContent } from '../../../types';

interface QuoteTabProps {
  siteContentData: SiteContent;
  setSiteContentData: React.Dispatch<React.SetStateAction<SiteContent | null>>;
}

/** Every word in the quote request form, in both languages. */
const FIELDS: Array<[string, string]> = [
  ['badge', 'الشارة أعلى النموذج'],
  ['title', 'عنوان النموذج'],
  ['subtitle', 'السطر تحت العنوان'],
  ['nameLabel', 'حقل: الاسم'],
  ['namePlaceholder', 'مثال الاسم'],
  ['emailLabel', 'حقل: البريد الإلكتروني'],
  ['emailPlaceholder', 'مثال البريد'],
  ['phoneLabel', 'حقل: الهاتف'],
  ['phonePlaceholder', 'مثال الهاتف'],
  ['companyLabel', 'حقل: الشركة'],
  ['companyPlaceholder', 'مثال الشركة'],
  ['sectorLabel', 'حقل: قطاع التطبيق'],
  ['sectorPlaceholder', 'اختيار قطاع التطبيق'],
  ['messageLabel', 'حقل: الكمية والتفاصيل'],
  ['messagePlaceholder', 'مثال الكمية والتفاصيل'],
  ['submit', 'زر الإرسال'],
  ['successTitle', 'عنوان رسالة النجاح'],
  ['successBody', 'نص رسالة النجاح'],
  ['successClose', 'زر الإغلاق بعد النجاح'],
  ['errorText', 'رسالة الخطأ'],
];

export default function QuoteTab({ siteContentData, setSiteContentData }: QuoteTabProps) {
  const qf = siteContentData.quoteForm;
  if (!qf) return null;

  const set = (patch: Record<string, unknown>) =>
    setSiteContentData({
      ...siteContentData,
      quoteForm: { ...qf, ...patch },
    });

  const sectors = qf.sectors || [];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-5">
        <div className="border-b border-[#eef0f2] pb-4">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">نموذج طلب عرض السعر (Quote form)</h3>
          <p className="text-xs text-[#6b7480] mt-0.5">
            كل نص في نموذج طلب العرض الذي يفتح من أي زر في الموقع، بالعربية والإنجليزية.
          </p>
        </div>

        <div className="space-y-4">
          {FIELDS.map(([key, label]) => {
            const arKey = key + 'Ar';
            const long = key.includes('Placeholder') || key.includes('Body') || key === 'subtitle';
            return (
              <div key={key} className="rounded-xl border border-[#eef0f2] p-4">
                <p className="text-xs font-bold text-[#1f3161] mb-2">{label}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">عربي</label>
                    {long ? (
                      <textarea
                        rows={2}
                        dir="rtl"
                        value={(qf[arKey as keyof typeof qf] as string) || ''}
                        onChange={(e) => set({ [arKey]: e.target.value })}
                        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                      />
                    ) : (
                      <input
                        type="text"
                        dir="rtl"
                        value={(qf[arKey as keyof typeof qf] as string) || ''}
                        onChange={(e) => set({ [arKey]: e.target.value })}
                        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                      />
                    )}
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">English</label>
                    {long ? (
                      <textarea
                        rows={2}
                        value={(qf[key as keyof typeof qf] as string) || ''}
                        onChange={(e) => set({ [key]: e.target.value })}
                        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                      />
                    ) : (
                      <input
                        type="text"
                        value={(qf[key as keyof typeof qf] as string) || ''}
                        onChange={(e) => set({ [key]: e.target.value })}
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

      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
        <div className="border-b border-[#eef0f2] pb-4">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">قطاعات التطبيق (Sectors)</h3>
          <p className="text-xs text-[#6b7480] mt-0.5">
            القائمة المنسدلة في النموذج. القيمة هي ما يُسجل مع الطلب، فلا تغيّرها بعد بدء الاستخدام.
          </p>
        </div>
        <div className="space-y-3">
          {sectors.map((sector, idx) => {
            const patchSector = (patch: Record<string, string>) => {
              const next = sectors.map((s, i) => (i === idx ? { ...s, ...patch } : s));
              set({ sectors: next });
            };
            return (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-[#eef0f2] p-4">
                <div>
                  <label className="block text-[11px] font-bold text-[#3c4653] mb-1">القيمة المسجلة</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={sector.value}
                    onChange={(e) => patchSector({ value: e.target.value })}
                    className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#3c4653] mb-1">عربي</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={sector.labelAr || ''}
                    onChange={(e) => patchSector({ labelAr: e.target.value })}
                    className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#3c4653] mb-1">English</label>
                  <input
                    type="text"
                    value={sector.label}
                    onChange={(e) => patchSector({ label: e.target.value })}
                    className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
