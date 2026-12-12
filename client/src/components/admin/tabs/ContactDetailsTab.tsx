'use client';

import React from 'react';
import { SiteContent } from '../../../types';

interface ContactDetailsTabProps {
  siteContentData: SiteContent;
  setSiteContentData: React.Dispatch<React.SetStateAction<SiteContent | null>>;
}

/**
 * The details every page reads: the phone, the email, the address and the number
 * visitors reach the company on over WhatsApp. They live in one record so the
 * footer, the contact page, the floating button and the solution pages all show
 * what the dashboard says, instead of each carrying its own copy.
 */
export default function ContactDetailsTab({ siteContentData, setSiteContentData }: ContactDetailsTabProps) {
  const info: NonNullable<SiteContent['contactInfo']> =
    siteContentData.contactInfo || { phone: '', email: '', address: '', addressAr: '' };

  const set = (patch: Record<string, string>) =>
    setSiteContentData({
      ...siteContentData,
      contactInfo: { ...info, ...patch },
    });

  const field = (
    key: 'phone' | 'email' | 'address' | 'addressAr' | 'whatsapp' | 'mapEmbedUrl',
    label: string,
    hint: string,
    dir: 'rtl' | 'ltr' = 'ltr'
  ) => (
    <div className="rounded-xl border border-[#eef0f2] p-4">
      <p className="text-xs font-bold text-[#1f3161]">{label}</p>
      <p className="text-[11px] text-[#8a929a] mb-2">{hint}</p>
      <input
        type="text"
        dir={dir}
        value={(info[key] as string) || ''}
        onChange={(e) => set({ [key]: e.target.value })}
        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
      />
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-5">
        <div className="border-b border-[#eef0f2] pb-4">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">بيانات التواصل (Contact details)</h3>
          <p className="text-xs text-[#6b7480] mt-0.5">
            هذه البيانات تظهر في الفوتر وصفحة اتصل بنا وكل أزرار واتساب في الموقع. عدّلها هنا واضغط حفظ، ثم حدّث الصفحة لتراها.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {field('phone', 'رقم الهاتف', 'يظهر في الفوتر وصفحة التواصل وبيانات الموقع لمحركات البحث')}
          {field('email', 'البريد الإلكتروني', 'يظهر في الفوتر وصفحة التواصل')}
          {field(
            'whatsapp',
            'رقم واتساب الموقع',
            'كل أزرار واتساب في الموقع تستخدم هذا الرقم. اكتبه بصيغة دولية مثل 201012345678 أو +20 101 234 5678. اتركه فارغاً لإخفاء أزرار واتساب.'
          )}
          {field('mapEmbedUrl', 'رابط خريطة جوجل (Embed)', 'رابط الـ embed الذي يظهر في صفحة التواصل. اتركه فارغاً لخريطة مبنية على العنوان.')}
          {field('address', 'العنوان (إنجليزي)', 'يظهر في الفوتر وصفحة التواصل', 'ltr')}
          {field('addressAr', 'العنوان (عربي)', 'يظهر في الفوتر وصفحة التواصل بالعربية', 'rtl')}
        </div>

        <p className="text-[11px] text-[#8a929a]">
          التعديلات تُحفظ بزر «حفظ» في الأعلى، مثل باقي تبويبات المحتوى.
        </p>
      </div>
    </div>
  );
}
