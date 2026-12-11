'use client';

import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { SiteContent } from '../../../types';

interface PagesTabProps {
  siteContentData: SiteContent;
  setSiteContentData: React.Dispatch<React.SetStateAction<SiteContent | null>>;
}

interface InfoSection {
  title: string;
  titleAr: string;
  body: string;
  bodyAr: string;
}

interface InfoPageContent {
  slug: string;
  title: string;
  titleAr: string;
  intro: string;
  introAr: string;
  image: string;
  sections: InfoSection[];
}

/** Packaging, FAQ, Blog and Careers: every word of them, in both languages. */
export default function PagesTab({ siteContentData, setSiteContentData }: PagesTabProps) {
  const pages = ((siteContentData as any).infoPages || []) as InfoPageContent[];
  if (!pages.length) return null;

  const setPage = (index: number, patch: Partial<InfoPageContent>) => {
    const next = pages.map((p, i) => (i === index ? { ...p, ...patch } : p));
    setSiteContentData({ ...siteContentData, infoPages: next } as SiteContent);
  };

  const setSection = (pageIndex: number, sectionIndex: number, patch: Partial<InfoSection>) => {
    const page = pages[pageIndex];
    const sections = page.sections.map((s, i) => (i === sectionIndex ? { ...s, ...patch } : s));
    setPage(pageIndex, { sections });
  };

  const addSection = (pageIndex: number) =>
    setPage(pageIndex, {
      sections: [...pages[pageIndex].sections, { title: '', titleAr: '', body: '', bodyAr: '' }],
    });

  const removeSection = (pageIndex: number, sectionIndex: number) =>
    setPage(pageIndex, { sections: pages[pageIndex].sections.filter((_, i) => i !== sectionIndex) });

  const input = (value: string, onChange: (v: string) => void, ar = false, area = false) =>
    area ? (
      <textarea
        rows={3}
        dir={ar ? 'rtl' : 'ltr'}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
      />
    ) : (
      <input
        type="text"
        dir={ar ? 'rtl' : 'ltr'}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
      />
    );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm">
        <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">الصفحات التعريفية</h3>
        <p className="text-xs text-[#6b7480] mt-0.5">
          التعبئة، الأسئلة الشائعة، المدونة، الوظائف. كل نص فيها بالعربية والإنجليزية.
        </p>
      </div>

      {pages.map((page, pageIndex) => (
        <div key={page.slug} className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#eef0f2] pb-3">
            <h4 className="text-sm font-bold text-[#1f3161]">/{page.slug}</h4>
            <button
              type="button"
              onClick={() => addSection(pageIndex)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-[#1f3161] rounded-lg text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>إضافة بطاقة</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#3c4653] mb-1">العنوان (عربي)</label>
              {input(page.titleAr, (v) => setPage(pageIndex, { titleAr: v }), true)}
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#3c4653] mb-1">Title (EN)</label>
              {input(page.title, (v) => setPage(pageIndex, { title: v }))}
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#3c4653] mb-1">المقدمة (عربي)</label>
              {input(page.introAr, (v) => setPage(pageIndex, { introAr: v }), true, true)}
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#3c4653] mb-1">Intro (EN)</label>
              {input(page.intro, (v) => setPage(pageIndex, { intro: v }), false, true)}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#3c4653] mb-1">صورة الصفحة (رابط)</label>
              {input(page.image, (v) => setPage(pageIndex, { image: v }))}
            </div>
          </div>

          <div className="space-y-3">
            {page.sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="rounded-xl border border-[#eef0f2] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#9ba0a6]">#{sectionIndex + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeSection(pageIndex, sectionIndex)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>حذف</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">العنوان (عربي)</label>
                    {input(section.titleAr, (v) => setSection(pageIndex, sectionIndex, { titleAr: v }), true)}
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">Title (EN)</label>
                    {input(section.title, (v) => setSection(pageIndex, sectionIndex, { title: v }))}
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">النص (عربي)</label>
                    {input(section.bodyAr, (v) => setSection(pageIndex, sectionIndex, { bodyAr: v }), true, true)}
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">Body (EN)</label>
                    {input(section.body, (v) => setSection(pageIndex, sectionIndex, { body: v }), false, true)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
