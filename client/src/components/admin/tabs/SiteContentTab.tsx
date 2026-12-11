'use client';

import React from 'react';
import Image from 'next/image';
import { Plus, Trash2, Upload, MessageSquare, Save } from 'lucide-react';
import { SiteContent } from '../../../types';

interface SiteContentTabProps {
  siteContentData: SiteContent;
  setSiteContentData: React.Dispatch<React.SetStateAction<SiteContent | null>>;
  onOpenMetricModal: () => void;
  onDeleteMetric: (index: number) => void;
  onOpenPointModal: () => void;
  onDeletePoint: (index: number) => void;
  onWhyUsImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onResetWhyUsImage: () => void;
  onOpenBrandModal: () => void;
  onDeleteBrand: (index: number) => void;
  onBrandImageUpload: (index: number, file: File) => void;
  onUploadContentImage: (file: File) => Promise<string | null>;
  uploadingItem: string | null;
  onSaveContent: () => void;
  savingContent: boolean;
}

export default function SiteContentTab({
  siteContentData,
  setSiteContentData,
  onOpenMetricModal,
  onDeleteMetric,
  onOpenPointModal,
  onDeletePoint,
  onWhyUsImageUpload,
  onResetWhyUsImage,
  onOpenBrandModal,
  onDeleteBrand,
  onBrandImageUpload,
  onUploadContentImage,
  uploadingItem,
  onSaveContent,
  savingContent,
}: SiteContentTabProps) {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* PRODUCT PAGE EXTRAS: hidden by default so the page matches the reference */}
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
        <div className="border-b border-[#eef0f2] pb-3">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">
            صفحة المنتج: أقسام إضافية (Product page extras)
          </h3>
          <p className="text-xs text-[#6b7480] mt-0.5">
            أقسام إضافية تظهر أسفل منتجات ذات صلة. معطلة افتراضياً حتى تطابق الصفحة الفيديو المرجعي.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { key: 'showSpecs', label: 'جدول المواصفات' },
            { key: 'showFeatures', label: 'المزايا والخصائص' },
            { key: 'showPackaging', label: 'أشكال التعبئة' },
          ].map((item) => {
            const pd = (siteContentData.productDetail || {}) as Record<string, boolean | undefined>;
            const checked = Boolean(pd[item.key]);
            return (
              <label
                key={item.key}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-[#e7e8eb] bg-[#fafaf8] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) =>
                    setSiteContentData((prev) => {
                      if (!prev) return prev;
                      const base = {
                        showSpecs: Boolean(prev.productDetail?.showSpecs),
                        showFeatures: Boolean(prev.productDetail?.showFeatures),
                        showPackaging: Boolean(prev.productDetail?.showPackaging),
                      };
                      return { ...prev, productDetail: { ...base, [item.key]: e.target.checked } };
                    })
                  }
                  className="w-4 h-4 accent-[#1f3161]"
                />
                <span className="text-xs font-bold text-[#171a1e]">{item.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 1. STATS & METRICS (CRUD) */}
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#eef0f2] pb-3">
          <div>
            <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">
              المؤشرات الرقمية والإحصائيات (Stats & Metrics)
            </h3>
            <p className="text-xs text-[#6b7480] mt-0.5">
              إضافة أو تعديل الإحصائيات والأرقام المعروضة في شريط الأرقام القياسية بالموقع.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenMetricModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-[#1f3161] hover:bg-[#eef3f2] rounded-lg text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>إضافة مؤشر رقمي</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {(siteContentData.stats?.metrics || []).map((metric, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-2 relative group">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-[#6b7480]">المؤشر #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => onDeleteMetric(idx)}
                  className="text-red-500 hover:text-red-700 p-1 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                  title="حذف المؤشر"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <label className="text-[10px] font-bold text-[#3c4653] block">القيمة (مثال: +25، 1997)</label>
                <input
                  type="text"
                  value={metric.value}
                  onChange={(e) => {
                    const updated = [...(siteContentData.stats.metrics || [])];
                    updated[idx] = { ...updated[idx], value: e.target.value };
                    setSiteContentData({
                      ...siteContentData,
                      stats: { ...siteContentData.stats, metrics: updated },
                    });
                  }}
                  className="w-full px-2.5 py-1 text-xs bg-white border border-[#e7e8eb] rounded-lg font-black"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-[#3c4653] block">التسمية (العربية)</label>
                <input
                  type="text"
                  dir="rtl"
                  value={metric.labelAr || ''}
                  onChange={(e) => {
                    const updated = [...(siteContentData.stats.metrics || [])];
                    updated[idx] = { ...updated[idx], labelAr: e.target.value };
                    setSiteContentData({
                      ...siteContentData,
                      stats: { ...siteContentData.stats, metrics: updated },
                    });
                  }}
                  className="w-full px-2.5 py-1 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-[#3c4653] block">Label (English)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={metric.label}
                  onChange={(e) => {
                    const updated = [...(siteContentData.stats.metrics || [])];
                    updated[idx] = { ...updated[idx], label: e.target.value };
                    setSiteContentData({
                      ...siteContentData,
                      stats: { ...siteContentData.stats, metrics: updated },
                    });
                  }}
                  className="w-full px-2.5 py-1 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. WHY CHOOSE US (CRUD) */}
      {siteContentData.whyChooseUs && (
        <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[#eef0f2] pb-4">
            <div>
              <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">
                لماذا تختار عصامكو؟ (مميزاتنا ومعايير الجودة)
              </h3>
              <p className="text-xs text-[#6b7480] mt-0.5">
                صورة المختبر ومزايا الجودة والاعتمادات القياسية والخبرة الصناعية.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenPointModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 text-[#1f3161] hover:bg-[#eef3f2] rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>إضافة ميزة جديدة</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Photo Upload */}
            <div className="lg:col-span-4 space-y-3">
              <span className="text-xs font-bold text-[#3c4653] block">صورة كيميائي المختبر</span>
              <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-[#f4f5f6] border border-[#e7e8eb]">
                <Image
                  src={siteContentData.whyChooseUs.image || 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957494/dsda5qdcschbu2ng8bcr.png'}
                  alt="Why Choose Us Preview"
                  fill
                  className="object-cover object-center"
                />
                {uploadingItem === 'why-us' && (
                  <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2 text-white">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs font-semibold">جاري الرفع إلى Cloudinary...</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <label className="flex-1 cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onWhyUsImageUpload}
                    className="hidden"
                  />
                  <div className="w-full py-2 px-3 rounded-xl bg-blue-50 hover:bg-[#eef3f2] border border-[#dbe4e8] text-[#1f3161] text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>رفع صورة المختبر</span>
                  </div>
                </label>

                <button
                  type="button"
                  onClick={onResetWhyUsImage}
                  className="py-2 px-3 rounded-xl bg-[#f4f5f6] hover:bg-slate-200 text-[#3c4653] text-xs font-semibold transition-colors cursor-pointer"
                  title="استعادة الصورة الأصلية"
                >
                  استعادة
                </button>
              </div>
            </div>

            {/* Feature Points CRUD list */}
            <div className="lg:col-span-8 space-y-4">
              <div className="space-y-3">
                {siteContentData.whyChooseUs.points?.map((pt, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-2 relative">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-[#1f3161]">ميزة #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => onDeletePoint(idx)}
                        className="text-red-500 hover:text-red-700 p-1 rounded-md hover:bg-red-50 transition-colors"
                        title="حذف الميزة"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        dir="rtl"
                        value={pt.titleAr}
                        placeholder="العنوان (عربي)"
                        onChange={(e) => {
                          const updated = [...siteContentData.whyChooseUs.points];
                          updated[idx] = { ...updated[idx], titleAr: e.target.value };
                          setSiteContentData({
                            ...siteContentData,
                            whyChooseUs: { ...siteContentData.whyChooseUs, points: updated },
                          });
                        }}
                        className="w-full px-2.5 py-1 text-xs bg-white border border-[#e7e8eb] rounded-lg font-semibold"
                      />
                      <input
                        type="text"
                        dir="ltr"
                        value={pt.title}
                        placeholder="العنوان (English)"
                        onChange={(e) => {
                          const updated = [...siteContentData.whyChooseUs.points];
                          updated[idx] = { ...updated[idx], title: e.target.value };
                          setSiteContentData({
                            ...siteContentData,
                            whyChooseUs: { ...siteContentData.whyChooseUs, points: updated },
                          });
                        }}
                        className="w-full px-2.5 py-1 text-xs bg-white border border-[#e7e8eb] rounded-lg font-semibold"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <textarea
                        rows={2}
                        dir="rtl"
                        value={pt.descAr}
                        placeholder="الوصف (عربي)"
                        onChange={(e) => {
                          const updated = [...siteContentData.whyChooseUs.points];
                          updated[idx] = { ...updated[idx], descAr: e.target.value };
                          setSiteContentData({
                            ...siteContentData,
                            whyChooseUs: { ...siteContentData.whyChooseUs, points: updated },
                          });
                        }}
                        className="w-full px-2.5 py-1 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                      />
                      <textarea
                        rows={2}
                        dir="ltr"
                        value={pt.desc}
                        placeholder="الوصف (English)"
                        onChange={(e) => {
                          const updated = [...siteContentData.whyChooseUs.points];
                          updated[idx] = { ...updated[idx], desc: e.target.value };
                          setSiteContentData({
                            ...siteContentData,
                            whyChooseUs: { ...siteContentData.whyChooseUs, points: updated },
                          });
                        }}
                        className="w-full px-2.5 py-1 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. OUR BRANDS (CRUD) */}
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-[#eef0f2] pb-4">
          <div>
            <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider">
              العلامات التجارية الشريكة (Our Brands)
            </h3>
            <p className="text-xs text-[#6b7480] mt-0.5">
              إدارة شعارات العلامات التجارية المصنعة لدى عصامكو (بريللانت، سافون، ويف، باور 3).
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBrandModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 text-[#1f3161] hover:bg-[#eef3f2] rounded-lg text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>إضافة علامة تجارية</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {(siteContentData.brands || []).map((brand, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-3 relative">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#1f3161]">ماركة #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => onDeleteBrand(idx)}
                  className="text-red-500 hover:text-red-700 p-1 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                  title="حذف العلامة التجارية"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="relative h-20 w-full rounded-xl bg-white border border-[#e7e8eb] flex items-center justify-center p-2">
                <Image
                  src={brand.logo || brand.image || 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/rymthyi4ab7webrgrc4s.jpg'}
                  alt={brand.name}
                  width={120}
                  height={40}
                  className="object-contain max-h-12 w-auto"
                />
                {uploadingItem === `brand-${idx}` && (
                  <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center text-white text-xs font-bold">
                    جاري الرفع...
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3c4653] mb-0.5">اسم الماركة (العربية)</label>
                <input
                  type="text"
                  dir="rtl"
                  value={brand.nameAr || ''}
                  onChange={(e) => {
                    const updated = [...(siteContentData.brands || [])];
                    updated[idx] = { ...updated[idx], nameAr: e.target.value };
                    setSiteContentData({
                      ...siteContentData,
                      brands: updated,
                    });
                  }}
                  className="w-full px-2.5 py-1 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3c4653] mb-0.5">اسم الماركة (English)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={brand.name}
                  onChange={(e) => {
                    const updated = [...(siteContentData.brands || [])];
                    updated[idx] = { ...updated[idx], name: e.target.value };
                    setSiteContentData({
                      ...siteContentData,
                      brands: updated,
                    });
                  }}
                  className="w-full px-2.5 py-1 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                />
              </div>

              <label className="block cursor-pointer pt-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onBrandImageUpload(idx, file);
                  }}
                  className="hidden"
                />
                <div className="w-full py-1.5 px-2 rounded-lg bg-white hover:bg-[#f4f5f6] border border-slate-300 text-[#3c4653] text-[11px] font-bold text-center flex items-center justify-center gap-1 transition-colors">
                  <Upload className="w-3 h-3 text-[#1f3161]" />
                  <span>رفع الشعار</span>
                </div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* 4. SUPPLY PARTNERSHIP CTA BANNER */}
      {siteContentData.partnershipCta && (
        <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider border-b border-[#eef0f2] pb-3">
            بانر دعوة الشراكة والتوريد (Partnership CTA)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#3c4653] mb-1">العنوان الرئيسي (العربية)</label>
              <input
                type="text"
                dir="rtl"
                value={siteContentData.partnershipCta.titleAr}
                onChange={(e) =>
                  setSiteContentData({
                    ...siteContentData,
                    partnershipCta: { ...siteContentData.partnershipCta, titleAr: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3c4653] mb-1">العنوان الرئيسي (English)</label>
              <input
                type="text"
                dir="ltr"
                value={siteContentData.partnershipCta.title}
                onChange={(e) =>
                  setSiteContentData({
                    ...siteContentData,
                    partnershipCta: { ...siteContentData.partnershipCta, title: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#3c4653] mb-1">العنوان الفرعي (العربية)</label>
              <input
                type="text"
                dir="rtl"
                value={siteContentData.partnershipCta.subtitleAr}
                onChange={(e) =>
                  setSiteContentData({
                    ...siteContentData,
                    partnershipCta: { ...siteContentData.partnershipCta, subtitleAr: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3c4653] mb-1">العنوان الفرعي (English)</label>
              <input
                type="text"
                dir="ltr"
                value={siteContentData.partnershipCta.subtitle}
                onChange={(e) =>
                  setSiteContentData({
                    ...siteContentData,
                    partnershipCta: { ...siteContentData.partnershipCta, subtitle: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

      {/* 4b. CONTACT DETAILS (single source for contact page, footer and metadata) */}
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider border-b border-[#eef0f2] pb-3">
          بيانات التواصل (تظهر في صفحة تواصل معنا والفوتر وبيانات الموقع)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#3c4653] mb-1">رقم الهاتف</label>
            <input
              type="text"
              dir="ltr"
              placeholder="+20 100 123 4567"
              value={siteContentData.contactInfo?.phone || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  contactInfo: { ...(siteContentData.contactInfo || { email: '', address: '', addressAr: '' }), phone: e.target.value },
                })
              }
              className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3c4653] mb-1">البريد الإلكتروني</label>
            <input
              type="email"
              dir="ltr"
              placeholder="info@essamco.com"
              value={siteContentData.contactInfo?.email || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  contactInfo: { ...(siteContentData.contactInfo || { phone: '', address: '', addressAr: '' }), email: e.target.value },
                })
              }
              className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#3c4653] mb-1">العنوان (العربية)</label>
            <input
              type="text"
              dir="rtl"
              placeholder="مدينة الفيوم الجديدة، محافظة الفيوم، مصر"
              value={siteContentData.contactInfo?.addressAr || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  contactInfo: { ...(siteContentData.contactInfo || { phone: '', email: '', address: '' }), addressAr: e.target.value },
                })
              }
              className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3c4653] mb-1">العنوان (English)</label>
            <input
              type="text"
              dir="ltr"
              placeholder="New Fayoum City, Fayoum Governorate, Egypt"
              value={siteContentData.contactInfo?.address || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  contactInfo: { ...(siteContentData.contactInfo || { phone: '', email: '', addressAr: '' }), address: e.target.value },
                })
              }
              className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#3c4653] mb-1">رقم واتساب (اختياري)</label>
            <input
              type="text"
              dir="ltr"
              placeholder="+201001234567"
              value={siteContentData.contactInfo?.whatsapp || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  contactInfo: { ...(siteContentData.contactInfo || { phone: '', email: '', address: '', addressAr: '' }), whatsapp: e.target.value },
                })
              }
              className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3c4653] mb-1">رابط خريطة (Google Maps embed، اختياري)</label>
            <input
              type="text"
              dir="ltr"
              placeholder="https://www.google.com/maps/embed?pb=..."
              value={siteContentData.contactInfo?.mapEmbedUrl || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  contactInfo: { ...(siteContentData.contactInfo || { phone: '', email: '', address: '', addressAr: '' }), mapEmbedUrl: e.target.value },
                })
              }
              className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>
        </div>
      </div>

      {/* 5. FOOTER SETTINGS */}
      {siteContentData.footerSettings && (
        <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider border-b border-[#eef0f2] pb-3">
            إعدادات الفوتر ونصوص التذييل
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#3c4653] mb-1">شعار الشركة في الفوتر (العربية)</label>
              <input
                type="text"
                dir="rtl"
                value={siteContentData.footerSettings.taglineAr}
                onChange={(e) =>
                  setSiteContentData({
                    ...siteContentData,
                    footerSettings: { ...siteContentData.footerSettings, taglineAr: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3c4653] mb-1">شعار الشركة في الفوتر (English)</label>
              <input
                type="text"
                dir="ltr"
                value={siteContentData.footerSettings.tagline}
                onChange={(e) =>
                  setSiteContentData({
                    ...siteContentData,
                    footerSettings: { ...siteContentData.footerSettings, tagline: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#3c4653] mb-1">حقوق الملكية (العربية)</label>
              <input
                type="text"
                dir="rtl"
                value={siteContentData.footerSettings.copyrightAr}
                onChange={(e) =>
                  setSiteContentData({
                    ...siteContentData,
                    footerSettings: { ...siteContentData.footerSettings, copyrightAr: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3c4653] mb-1">حقوق الملكية (English)</label>
              <input
                type="text"
                dir="ltr"
                value={siteContentData.footerSettings.copyright}
                onChange={(e) =>
                  setSiteContentData({
                    ...siteContentData,
                    footerSettings: { ...siteContentData.footerSettings, copyright: e.target.value },
                  })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

      {/* 5b. BRANDING: logo and certification seals (uploaded, not hardcoded) */}
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-5">
        <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider border-b border-[#eef0f2] pb-3">
          الهوية: الشعار وأختام الجودة
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-4 items-start">
          <div className="rounded-xl border border-[#e7e8eb] bg-[#fafaf8] h-[80px] flex items-center justify-center p-2">
            {siteContentData.branding?.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={siteContentData.branding.logo}
                alt="logo"
                className="max-h-[64px] w-auto object-contain"
              />
            ) : (
              <span className="text-[11px] text-[#9ba0a6]">لا يوجد شعار</span>
            )}
          </div>
          <div className="space-y-3">
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1f3161] text-white text-xs font-bold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              {uploadingItem === 'branding-logo' ? 'جارٍ الرفع...' : 'رفع شعار جديد'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const url = await onUploadContentImage(file);
                  if (url) {
                    setSiteContentData((prev) =>
                      prev ? { ...prev, branding: { ...(prev.branding || {}), logo: url } } : prev
                    );
                  }
                  e.target.value = '';
                }}
              />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#3c4653] mb-1">وصف الشعار (عربي)</label>
                <input
                  type="text"
                  dir="rtl"
                  value={siteContentData.branding?.logoAltAr || ''}
                  onChange={(e) =>
                    setSiteContentData((prev) =>
                      prev ? { ...prev, branding: { ...(prev.branding || {}), logoAltAr: e.target.value } } : prev
                    )
                  }
                  className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3c4653] mb-1">وصف الشعار (English)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={siteContentData.branding?.logoAlt || ''}
                  onChange={(e) =>
                    setSiteContentData((prev) =>
                      prev ? { ...prev, branding: { ...(prev.branding || {}), logoAlt: e.target.value } } : prev
                    )
                  }
                  className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#eef0f2] pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-[#3c4653]">أختام الجودة (تظهر أسفل شريط الأرقام)</p>
            <button
              type="button"
              onClick={() =>
                setSiteContentData((prev) =>
                  prev
                    ? {
                        ...prev,
                        branding: {
                          ...(prev.branding || {}),
                          seals: [...(prev.branding?.seals || []), { image: '', alt: '', altAr: '' }],
                        },
                      }
                    : prev
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e7e8eb] text-xs font-bold text-[#1f3161] hover:bg-[#fafaf8]"
            >
              <Plus className="w-3.5 h-3.5" /> إضافة ختم
            </button>
          </div>
          <div className="space-y-3">
            {(siteContentData.branding?.seals || []).map((seal, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-[72px_auto_1fr_1fr_auto] gap-3 items-center rounded-xl border border-[#e7e8eb] bg-[#fafaf8] p-3">
                <div className="h-[56px] flex items-center justify-center rounded-lg bg-white border border-[#e7e8eb] p-1">
                  {seal.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={seal.image} alt={seal.alt || 'seal'} className="max-h-[46px] w-auto object-contain" />
                  ) : (
                    <span className="text-[10px] text-[#9ba0a6]">فارغ</span>
                  )}
                </div>
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#e7e8eb] text-[11px] font-bold text-[#1f3161] cursor-pointer">
                  <Upload className="w-3 h-3" />
                  {uploadingItem === `seal-${idx}` ? '...' : 'رفع'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const url = await onUploadContentImage(file);
                      if (url) {
                        setSiteContentData((prev) => {
                          if (!prev) return prev;
                          const seals = [...(prev.branding?.seals || [])];
                          seals[idx] = { ...seals[idx], image: url };
                          return { ...prev, branding: { ...(prev.branding || {}), seals } };
                        });
                      }
                      e.target.value = '';
                    }}
                  />
                </label>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Alt (EN)"
                  value={seal.alt || ''}
                  onChange={(e) =>
                    setSiteContentData((prev) => {
                      if (!prev) return prev;
                      const seals = [...(prev.branding?.seals || [])];
                      seals[idx] = { ...seals[idx], alt: e.target.value };
                      return { ...prev, branding: { ...(prev.branding || {}), seals } };
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                />
                <input
                  type="text"
                  dir="rtl"
                  placeholder="الوصف بالعربية"
                  value={seal.altAr || ''}
                  onChange={(e) =>
                    setSiteContentData((prev) => {
                      if (!prev) return prev;
                      const seals = [...(prev.branding?.seals || [])];
                      seals[idx] = { ...seals[idx], altAr: e.target.value };
                      return { ...prev, branding: { ...(prev.branding || {}), seals } };
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSiteContentData((prev) => {
                      if (!prev) return prev;
                      const seals = (prev.branding?.seals || []).filter((_, i) => i !== idx);
                      return { ...prev, branding: { ...(prev.branding || {}), seals } };
                    })
                  }
                  className="p-2 rounded-lg text-[#b42318] hover:bg-[#fef3f2]"
                  aria-label="حذف"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5b-2. NAVIGATION LABELS */}
      {siteContentData.navSettings && (
        <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider border-b border-[#eef0f2] pb-3">
            نصوص شريط التنقل
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { key: 'home' as const, label: 'الرئيسية' },
              { key: 'products' as const, label: 'المنتجات' },
              { key: 'about' as const, label: 'من نحن' },
              { key: 'contact' as const, label: 'اتصل بنا' },
              { key: 'more' as const, label: 'المزيد' },
              { key: 'careers' as const, label: 'الوظائف' },
              { key: 'faq' as const, label: 'الأسئلة الشائعة' },
              { key: 'blog' as const, label: 'المدونة' },
              { key: 'quote' as const, label: 'زر طلب عرض السعر' },
            ].map((row) => (
              <div key={row.key} className="contents">
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">{row.label} (English)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={(siteContentData.navSettings as unknown as Record<string, string | undefined>)?.[row.key] || ''}
                    onChange={(e) =>
                      setSiteContentData((prev) =>
                        prev ? { ...prev, navSettings: { ...prev.navSettings, [row.key]: e.target.value } } : prev
                      )
                    }
                    className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">{row.label} (عربي)</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={(siteContentData.navSettings as unknown as Record<string, string | undefined>)?.[`${row.key}Ar`] || ''}
                    onChange={(e) =>
                      setSiteContentData((prev) =>
                        prev ? { ...prev, navSettings: { ...prev.navSettings, [`${row.key}Ar`]: e.target.value } } : prev
                      )
                    }
                    className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5c. FOOTER LINKS + NEWSLETTER STRINGS */}
      {siteContentData.footerSettings && (
        <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-[#171a1e] uppercase tracking-wider border-b border-[#eef0f2] pb-3">
            روابط الفوتر ونصوص النشرة البريدية
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { key: 'newsletterTitle' as const, keyAr: 'newsletterTitleAr' as const, label: 'عنوان النشرة', rtl: false },
              { key: 'newsletterPlaceholder' as const, keyAr: 'newsletterPlaceholderAr' as const, label: 'نص حقل البريد', rtl: false },
              { key: 'newsletterBtn' as const, keyAr: 'newsletterBtnAr' as const, label: 'زر الاشتراك', rtl: false },
              { key: 'newsletterDone' as const, keyAr: 'newsletterDoneAr' as const, label: 'رسالة النجاح', rtl: false },
              { key: 'newsletterError' as const, keyAr: 'newsletterErrorAr' as const, label: 'رسالة الخطأ', rtl: false },
            ].map((row) => (
              <div key={row.key} className="contents">
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">{row.label} (English)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={(siteContentData.footerSettings as unknown as Record<string, string | undefined>)?.[row.key] || ''}
                    onChange={(e) =>
                      setSiteContentData((prev) =>
                        prev
                          ? { ...prev, footerSettings: { ...prev.footerSettings, [row.key]: e.target.value } }
                          : prev
                      )
                    }
                    className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">{row.label} (عربي)</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={(siteContentData.footerSettings as unknown as Record<string, string | undefined>)?.[row.keyAr] || ''}
                    onChange={(e) =>
                      setSiteContentData((prev) =>
                        prev
                          ? { ...prev, footerSettings: { ...prev.footerSettings, [row.keyAr]: e.target.value } }
                          : prev
                      )
                    }
                    className="w-full px-3 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#eef0f2] pt-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#3c4653]">روابط الفوتر</p>
              <button
                type="button"
                onClick={() =>
                  setSiteContentData((prev) =>
                    prev
                      ? {
                          ...prev,
                          footerSettings: {
                            ...prev.footerSettings,
                            links: [...(prev.footerSettings?.links || []), { label: '', labelAr: '', href: '/en' }],
                          },
                        }
                      : prev
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e7e8eb] text-xs font-bold text-[#1f3161] hover:bg-[#fafaf8]"
              >
                <Plus className="w-3.5 h-3.5" /> إضافة رابط
              </button>
            </div>
            {(siteContentData.footerSettings?.links || []).map((link, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Label (EN)"
                  value={link.label}
                  onChange={(e) =>
                    setSiteContentData((prev) => {
                      if (!prev) return prev;
                      const links = [...(prev.footerSettings?.links || [])];
                      links[idx] = { ...links[idx], label: e.target.value };
                      return { ...prev, footerSettings: { ...prev.footerSettings, links } };
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-lg"
                />
                <input
                  type="text"
                  dir="rtl"
                  placeholder="النص بالعربية"
                  value={link.labelAr || ''}
                  onChange={(e) =>
                    setSiteContentData((prev) => {
                      if (!prev) return prev;
                      const links = [...(prev.footerSettings?.links || [])];
                      links[idx] = { ...links[idx], labelAr: e.target.value };
                      return { ...prev, footerSettings: { ...prev.footerSettings, links } };
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-lg"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    placeholder="/en/products"
                    value={link.href}
                    onChange={(e) =>
                      setSiteContentData((prev) => {
                        if (!prev) return prev;
                        const links = [...(prev.footerSettings?.links || [])];
                        links[idx] = { ...links[idx], href: e.target.value };
                        return { ...prev, footerSettings: { ...prev.footerSettings, links } };
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSiteContentData((prev) => {
                        if (!prev) return prev;
                        const links = (prev.footerSettings?.links || []).filter((_, i) => i !== idx);
                        return { ...prev, footerSettings: { ...prev.footerSettings, links } };
                      })
                    }
                    className="p-2 rounded-lg text-[#b42318] hover:bg-[#fef3f2]"
                    aria-label="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. SOCIAL MEDIA & WHATSAPP LINKS */}
      <div className="bg-white p-6 rounded-2xl border border-[#e7e8eb] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#eef0f2] pb-3">
          <div>
            <h3 className="text-sm font-bold text-[#171a1e] uppercase flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#1f3161]" />
              <span>روابط التواصل الاجتماعي وواتساب</span>
            </h3>
            <p className="text-xs text-[#6b7480] mt-0.5">
              المنصة التي تكتب لها رابطاً ستظهر أيقونتها في الفوتر وموقعك، والتي تتركها فارغة ستختفي تلقائياً.
            </p>
          </div>

          <span className="text-[11px] font-semibold text-[#1f3161] bg-blue-50 px-2.5 py-1 rounded-full border border-[#dbe4e8]">
            ظهور تلقائي عند الإدخال
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* WhatsApp */}
          <div className="sm:col-span-2 bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>رقم أو رابط واتساب المباشر (WhatsApp)</span>
              </label>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                {siteContentData.socialLinks?.whatsapp?.trim() ? '✓ مفعّل' : 'مخفي'}
              </span>
            </div>
            <input
              type="text"
              dir="ltr"
              value={siteContentData.socialLinks?.whatsapp || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  socialLinks: {
                    ...siteContentData.socialLinks,
                    whatsapp: e.target.value,
                  },
                })
              }
              placeholder="e.g. +201012345678 or https://wa.me/201012345678"
              className="w-full px-3 py-2 text-xs bg-white border border-emerald-300 rounded-xl focus:ring-1 focus:ring-emerald-500"
            />
            <p className="text-[10px] text-emerald-700 mt-1">
              يظهر في الفوتر بالإضافة لزر شات واتساب عائم في زاوية الموقع. اتركه فارغاً لإخفائه تماماً.
            </p>
          </div>

          {/* Facebook */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-[#3c4653]">رابط فيسبوك (Facebook)</label>
              <span className="text-[10px] font-bold text-[#9ba0a6]">
                {siteContentData.socialLinks?.facebook?.trim() ? '✓ مفعّل' : 'مخفي'}
              </span>
            </div>
            <input
              type="url"
              dir="ltr"
              value={siteContentData.socialLinks?.facebook || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  socialLinks: {
                    ...siteContentData.socialLinks,
                    facebook: e.target.value,
                  },
                })
              }
              placeholder="https://facebook.com/essamco"
              className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>

          {/* Instagram */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-[#3c4653]">رابط انستغرام (Instagram)</label>
              <span className="text-[10px] font-bold text-[#9ba0a6]">
                {siteContentData.socialLinks?.instagram?.trim() ? '✓ مفعّل' : 'مخفي'}
              </span>
            </div>
            <input
              type="url"
              dir="ltr"
              value={siteContentData.socialLinks?.instagram || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  socialLinks: {
                    ...siteContentData.socialLinks,
                    instagram: e.target.value,
                  },
                })
              }
              placeholder="https://instagram.com/essamco"
              className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>

          {/* LinkedIn */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-[#3c4653]">رابط لينكد إن (LinkedIn)</label>
              <span className="text-[10px] font-bold text-[#9ba0a6]">
                {siteContentData.socialLinks?.linkedin?.trim() ? '✓ مفعّل' : 'مخفي'}
              </span>
            </div>
            <input
              type="url"
              dir="ltr"
              value={siteContentData.socialLinks?.linkedin || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  socialLinks: {
                    ...siteContentData.socialLinks,
                    linkedin: e.target.value,
                  },
                })
              }
              placeholder="https://linkedin.com/company/essamco"
              className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>

          {/* Twitter / X */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-[#3c4653]">رابط منصة إكس / تويتر (X)</label>
              <span className="text-[10px] font-bold text-[#9ba0a6]">
                {siteContentData.socialLinks?.twitter?.trim() ? '✓ مفعّل' : 'مخفي'}
              </span>
            </div>
            <input
              type="url"
              dir="ltr"
              value={siteContentData.socialLinks?.twitter || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  socialLinks: {
                    ...siteContentData.socialLinks,
                    twitter: e.target.value,
                  },
                })
              }
              placeholder="https://x.com/essamco"
              className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>

          {/* YouTube */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-[#3c4653]">قناة يوتيوب (YouTube)</label>
              <span className="text-[10px] font-bold text-[#9ba0a6]">
                {siteContentData.socialLinks?.youtube?.trim() ? '✓ مفعّل' : 'مخفي'}
              </span>
            </div>
            <input
              type="url"
              dir="ltr"
              value={siteContentData.socialLinks?.youtube || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  socialLinks: {
                    ...siteContentData.socialLinks,
                    youtube: e.target.value,
                  },
                })
              }
              placeholder="https://youtube.com/@channel (اختياري)"
              className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>

          {/* TikTok */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-[#3c4653]">حساب تيك توك (TikTok)</label>
              <span className="text-[10px] font-bold text-[#9ba0a6]">
                {siteContentData.socialLinks?.tiktok?.trim() ? '✓ مفعّل' : 'مخفي'}
              </span>
            </div>
            <input
              type="url"
              dir="ltr"
              value={siteContentData.socialLinks?.tiktok || ''}
              onChange={(e) =>
                setSiteContentData({
                  ...siteContentData,
                  socialLinks: {
                    ...siteContentData.socialLinks,
                    tiktok: e.target.value,
                  },
                })
              }
              placeholder="https://tiktok.com/@profile (اختياري)"
              className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl"
            />
          </div>
        </div>
      </div>

      {/* Bottom Save Bar */}
      <div className="flex justify-end p-4 bg-white rounded-2xl border border-[#e7e8eb] shadow-sm">
        <button
          type="button"
          onClick={onSaveContent}
          disabled={savingContent}
          className="inline-flex items-center gap-2 px-8 py-3 bg-[#1f3161] hover:bg-[#182747] text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>حفظ ونشر التعديلات الحالية</span>
        </button>
      </div>
    </div>
  );
}
