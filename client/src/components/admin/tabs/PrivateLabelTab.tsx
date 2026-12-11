'use client';

import React from 'react';
import Image from 'next/image';
import { Plus, Sliders, Trash2, Upload } from 'lucide-react';
import { SiteContent } from '../../../types';

interface PrivateLabelTabProps {
  siteContentData: SiteContent;
  setSiteContentData: React.Dispatch<React.SetStateAction<SiteContent | null>>;
  onOpenAddCard: () => void;
  onOpenEditCard: (index: number) => void;
  onDeleteCard: (index: number) => void;
  onCardImageUpload: (index: number, file: File) => void;
  uploadingItem: string | null;
}

export default function PrivateLabelTab({
  siteContentData,
  setSiteContentData,
  onOpenAddCard,
  onOpenEditCard,
  onDeleteCard,
  onCardImageUpload,
  uploadingItem,
}: PrivateLabelTabProps) {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-[#eef0f2] pb-4">
          <div>
            <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">
              التصنيع لحساب الغير (Private Label)
            </h3>
            <p className="text-xs text-[#6b7480] mt-0.5">
              إدارة بطاقات خدمات التصنيع للشركات، التركيبات الكيميائية الخاصة، والتعبئة.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAddCard}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 text-[#1f3161] hover:bg-[#eef3f2] rounded-lg text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>إضافة بطاقة جديدة</span>
          </button>
        </div>

        <div className="rounded-xl border border-[#eef0f2] p-4 space-y-3">
          <p className="text-xs font-bold text-[#1f3161]">نصوص صفحة التصنيع للغير</p>
          {([
            ['heroEyebrow', 'الشريط العلوي'],
            ['heroTitle', 'عنوان الصفحة'],
            ['heroText', 'النص التعريفي'],
            ['breadcrumbHome', 'مسار التصفح: الرئيسية'],
            ['breadcrumbCurrent', 'مسار التصفح: الصفحة الحالية'],
            ['detailsButton', 'زر التفاصيل'],
            ['formSubject', 'موضوع نموذج الطلب'],
          ] as const).map(([key, label]) => {
            const arKey = `${key}Ar` as keyof typeof siteContentData.privateLabel;
            return (
              <div key={key} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#3c4653] mb-1">{label} (عربي)</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={(siteContentData.privateLabel[arKey] as string) || ''}
                    onChange={(e) =>
                      setSiteContentData({
                        ...siteContentData,
                        privateLabel: { ...siteContentData.privateLabel, [arKey]: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#3c4653] mb-1">{label} (English)</label>
                  <input
                    type="text"
                    value={(siteContentData.privateLabel[key] as string) || ''}
                    onChange={(e) =>
                      setSiteContentData({
                        ...siteContentData,
                        privateLabel: { ...siteContentData.privateLabel, [key]: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#3c4653] mb-1">عنوان القسم الرئيسي (العربية)</label>
            <input
              type="text"
              dir="rtl"
              value={siteContentData.privateLabel.titleAr}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  privateLabel: { ...siteContentData.privateLabel, titleAr: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3c4653] mb-1">عنوان القسم الرئيسي (English)</label>
            <input
              type="text"
              dir="ltr"
              value={siteContentData.privateLabel.title}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  privateLabel: { ...siteContentData.privateLabel, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>
        </div>

        {/* Cards Grid with CRUD Delete and Upload */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {siteContentData.privateLabel.cards.map((card, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-3 relative">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#1f3161]">بطاقة #{idx + 1}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onOpenEditCard(idx)}
                    className="text-[#1f3161] hover:text-blue-800 p-1.5 rounded-lg hover:bg-[#eef3f2]/60 transition-colors text-xs font-bold flex items-center gap-1 cursor-pointer"
                    title="تعديل تفاصيل البطاقة والمعرض"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>تعديل</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteCard(idx)}
                    className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                    title="حذف البطاقة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative h-32 w-full rounded-xl overflow-hidden bg-slate-200">
                <Image src={card.image} alt={card.title} fill className="object-cover" />
                {uploadingItem === `privateLabel-${idx}` && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs font-bold">
                    جاري الرفع...
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3c4653] mb-0.5">عنوان البطاقة (العربية)</label>
                <input
                  type="text"
                  dir="rtl"
                  value={card.titleAr || ''}
                  onChange={(e) => {
                    const updated = [...siteContentData.privateLabel.cards];
                    updated[idx] = { ...updated[idx], titleAr: e.target.value };
                    setSiteContentData({
                      ...siteContentData,
                      privateLabel: { ...siteContentData.privateLabel, cards: updated },
                    });
                  }}
                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3c4653] mb-0.5">عنوان البطاقة (English)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={card.title}
                  onChange={(e) => {
                    const updated = [...siteContentData.privateLabel.cards];
                    updated[idx] = { ...updated[idx], title: e.target.value };
                    setSiteContentData({
                      ...siteContentData,
                      privateLabel: { ...siteContentData.privateLabel, cards: updated },
                    });
                  }}
                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                />
              </div>

              <label className="block cursor-pointer pt-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onCardImageUpload(idx, file);
                  }}
                  className="hidden"
                />
                <div className="w-full py-2 px-3 rounded-lg bg-white hover:bg-[#f4f5f6] border border-slate-300 text-[#3c4653] text-xs font-bold text-center flex items-center justify-center gap-1 transition-colors">
                  <Upload className="w-3.5 h-3.5 text-[#1f3161]" />
                  <span>رفع صورة البطاقة</span>
                </div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
