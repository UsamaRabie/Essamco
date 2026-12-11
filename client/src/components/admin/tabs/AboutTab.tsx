'use client';

import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { SiteContent } from '../../../types';
import { ImageField } from '../ImageField';

interface AboutTabProps {
  siteContentData: SiteContent;
  setSiteContentData: React.Dispatch<React.SetStateAction<SiteContent | null>>;
}

/**
 * Every string on the About page, in both languages. Nothing on that page is
 * written in code, so if it is not here it does not exist.
 */
export default function AboutTab({ siteContentData, setSiteContentData }: AboutTabProps) {
  const about = siteContentData.about;
  if (!about) return null;

  const set = (patch: Partial<NonNullable<SiteContent['about']>>) =>
    setSiteContentData({
      ...siteContentData,
      about: { ...about, ...patch },
    });

  const setPrinciple = (index: number, patch: Record<string, string>) => {
    const principles = about.principles.map((p, i) => (i === index ? { ...p, ...patch } : p));
    set({ principles });
  };

  const addPrinciple = () =>
    set({ principles: [...about.principles, { title: '', titleAr: '', desc: '', descAr: '' }] });

  const removePrinciple = (index: number) =>
    set({ principles: about.principles.filter((_, i) => i !== index) });

  const field = (
    label: string,
    value: string,
    onChange: (v: string) => void,
    opts: { ar?: boolean; area?: boolean } = {}
  ) => (
    <div>
      <label className="block text-xs font-bold text-[#3c4653] mb-1">{label}</label>
      {opts.area ? (
        <textarea
          rows={4}
          dir={opts.ar ? 'rtl' : 'ltr'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm text-[#171a1e] focus:border-[#1f3161] focus:outline-none"
        />
      ) : (
        <input
          type="text"
          dir={opts.ar ? 'rtl' : 'ltr'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm text-[#171a1e] focus:border-[#1f3161] focus:outline-none"
        />
      )}
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-5">
        <div className="border-b border-[#eef0f2] pb-4">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">صفحة من نحن (About)</h3>
          <p className="text-xs text-[#6b7480] mt-0.5">كل نص في الصفحة، بالعربية والإنجليزية.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {field('العنوان (العربية)', about.titleAr, (v) => set({ titleAr: v }), { ar: true })}
          {field('Title (English)', about.title, (v) => set({ title: v }))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {field('النص التعريفي (العربية)', about.introAr, (v) => set({ introAr: v }), { ar: true, area: true })}
          {field('Intro (English)', about.intro, (v) => set({ intro: v }), { area: true })}
        </div>
        <ImageField
          label="صورة صفحة من نحن"
          value={about.image || ''}
          onChange={(v) => set({ image: v })}
          fallback="https://res.cloudinary.com/tyxw5abu/image/upload/v1796957659/kmjqrpo0fewvyzomjkk8.jpg"
          hint="تُستخدم في رأس صفحة من نحن على الموقع بالعربية والإنجليزية."
        />

        <div className="pt-2 border-t border-[#eef0f2]">
          <h4 className="text-xs font-bold text-[#1f3161] uppercase tracking-wider mb-3">الرؤية والرسالة</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {field('رؤيتنا / our (عربي)', about.visionEyebrowAr, (v) => set({ visionEyebrowAr: v }), { ar: true })}
            {field('Vision eyebrow (EN)', about.visionEyebrow, (v) => set({ visionEyebrow: v }))}
            {field('عنوان الرؤية (عربي)', about.visionTitleAr, (v) => set({ visionTitleAr: v }), { ar: true })}
            {field('Vision title (EN)', about.visionTitle, (v) => set({ visionTitle: v }))}
            {field('نص الرؤية (عربي)', about.visionTextAr, (v) => set({ visionTextAr: v }), { ar: true, area: true })}
            {field('Vision text (EN)', about.visionText, (v) => set({ visionText: v }), { area: true })}
            {field('رسالتنا / our (عربي)', about.missionEyebrowAr, (v) => set({ missionEyebrowAr: v }), { ar: true })}
            {field('Mission eyebrow (EN)', about.missionEyebrow, (v) => set({ missionEyebrow: v }))}
            {field('عنوان الرسالة (عربي)', about.missionTitleAr, (v) => set({ missionTitleAr: v }), { ar: true })}
            {field('Mission title (EN)', about.missionTitle, (v) => set({ missionTitle: v }))}
            {field('نص الرسالة (عربي)', about.missionTextAr, (v) => set({ missionTextAr: v }), { ar: true, area: true })}
            {field('Mission text (EN)', about.missionText, (v) => set({ missionText: v }), { area: true })}
          </div>
        </div>

        <div className="pt-2 border-t border-[#eef0f2]">
          <h4 className="text-xs font-bold text-[#1f3161] uppercase tracking-wider mb-3">المعايير المعتمدة</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {field('عنوان المعايير (عربي)', about.standardsTitleAr, (v) => set({ standardsTitleAr: v }), { ar: true })}
            {field('Standards title (EN)', about.standardsTitle, (v) => set({ standardsTitle: v }))}
            {field('سطر المعايير (عربي)', about.standardsSubtitleAr, (v) => set({ standardsSubtitleAr: v }), { ar: true })}
            {field('Standards line (EN)', about.standardsSubtitle, (v) => set({ standardsSubtitle: v }))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-[#eef0f2] pb-4">
          <div>
            <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">المبادئ</h3>
            <p className="text-xs text-[#6b7480] mt-0.5">ترتيب البطاقات كما يظهر في الصفحة.</p>
          </div>
          <button
            type="button"
            onClick={addPrinciple}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 text-[#1f3161] hover:bg-[#eef3f2] rounded-lg text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>إضافة مبدأ</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {field('عنوان القسم (عربي)', about.principlesTitleAr, (v) => set({ principlesTitleAr: v }), { ar: true })}
          {field('Section title (EN)', about.principlesTitle, (v) => set({ principlesTitle: v }))}
          {field('وصف القسم (عربي)', about.principlesSubtitleAr, (v) => set({ principlesSubtitleAr: v }), { ar: true })}
          {field('Section subtitle (EN)', about.principlesSubtitle, (v) => set({ principlesSubtitle: v }))}
        </div>

        <div className="space-y-4">
          {about.principles.map((p, index) => (
            <div key={index} className="rounded-xl border border-[#eef0f2] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#9ba0a6]">#{index + 1}</span>
                <button
                  type="button"
                  onClick={() => removePrinciple(index)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>حذف</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {field('العنوان (عربي)', p.titleAr, (v) => setPrinciple(index, { titleAr: v }), { ar: true })}
                {field('Title (EN)', p.title, (v) => setPrinciple(index, { title: v }))}
                {field('الوصف (عربي)', p.descAr, (v) => setPrinciple(index, { descAr: v }), { ar: true, area: true })}
                {field('Description (EN)', p.desc, (v) => setPrinciple(index, { desc: v }), { area: true })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
