import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Upload, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { Product, Category, Brand } from '../../../types';

interface ProductCrudModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  categories: Category[];
  brands: Brand[];
  onSave: (productData: Partial<Product>) => Promise<void>;
  onUploadImage: (file: File) => Promise<string | null>;
  isUploading: boolean;
}

const DEFAULT_BRANDS = [
  { value: 'essamco', label: 'عصامكو (ESSAMCO)' },
  { value: 'power', label: 'باور 3 (Power 3)' },
  { value: 'bauer', label: 'باور إندستريال (Bauer)' },
  { value: 'savon', label: 'سافون (Savon)' },
  { value: 'whiff', label: 'ويف (Whiff)' },
];

export default function ProductCrudModal({
  isOpen,
  onClose,
  product,
  categories,
  brands,
  onSave,
  onUploadImage,
  isUploading,
}: ProductCrudModalProps) {
  const isEditing = !!product;

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    nameAr: '',
    slug: '',
    category: categories[0]?.slug || '',
    brand: brands[0]?.slug || 'essamco',
    description: '',
    descriptionAr: '',
    shortDescription: '',
    shortDescriptionAr: '',
    features: [''],
    featuresAr: [''],
    specifications: {
      phLevel: '7.0 - 8.0',
      dilution: 'Ready to use',
      color: 'Clear',
      fragrance: 'Fresh',
      density: '1.02 g/cm³',
    },
    packSizes: ['1 Liter Bottle', '4 Liters Canister', '20 Liters Jerrycan'],
    packSizesAr: ['عبوة 1 لتر', 'عبوة 4 لتر', 'جالون 20 لتر'],
    specificationsAr: {
      phLevel: 'متعادل (7.0 - 8.0)',
      dilution: 'جاهز للاستخدام',
      color: 'شفاف',
      fragrance: 'منعش',
      density: '1.02 جم/سم³',
    },
    image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957447/u05vo5iuumy6uxqdaorv.jpg',
    images: [],
    isFeatured: false,
    inStock: true,
  });

  const [packSizeInput, setPackSizeInput] = useState('');
  const [activeTab, setActiveTab] = useState<'basic' | 'specs' | 'features' | 'media'>('basic');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        ...product,
        features: product.features && product.features.length > 0 ? product.features : [''],
        featuresAr: product.featuresAr && product.featuresAr.length > 0 ? product.featuresAr : [''],
        specifications: product.specifications || {
          phLevel: '7.0',
          dilution: 'Ready to use',
          color: 'Clear',
          fragrance: 'Fresh',
          density: '1.0 g/cm³',
        },
        packSizes: product.packSizes || [],
        packSizesAr: product.packSizesAr || [],
        specificationsAr: product.specificationsAr || {
          phLevel: '', dilution: '', color: '', fragrance: '', density: '',
        },
      });
    } else {
      setFormData({
        name: '',
        nameAr: '',
        slug: '',
        category: categories[0]?.slug || '',
        brand: brands[0]?.slug || 'essamco',
        description: '',
        descriptionAr: '',
        features: [''],
        featuresAr: [''],
        specifications: {
          phLevel: '7.0 - 8.0',
          dilution: '1:10 - 1:50',
          color: 'Clear Blue',
          fragrance: 'Fresh Pine',
          density: '1.02 g/cm³',
        },
        packSizes: ['4 Liters Canister', '20 Liters Jerrycan'],
        image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957447/u05vo5iuumy6uxqdaorv.jpg',
        images: [],
        isFeatured: false,
        inStock: true,
      });
    }
  }, [product, isOpen]);

  if (!isOpen) return null;

  // Auto-generate slug from English name if empty
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFormData((prev) => ({
      ...prev,
      name: val,
      slug: !prev.slug || !isEditing ? val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : prev.slug,
    }));
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = await onUploadImage(e.target.files[0]);
      if (url) {
        setFormData((prev) => ({
          ...prev,
          image: url,
          images: prev.images && prev.images.length > 0 ? [...prev.images, url] : [url],
        }));
      }
    }
  };

  const handleAddPackSize = () => {
    if (packSizeInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        packSizes: [...(prev.packSizes || []), packSizeInput.trim()],
      }));
      setPackSizeInput('');
    }
  };

  const handleRemovePackSize = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      packSizes: prev.packSizes?.filter((_, i) => i !== index),
    }));
  };

  const handleAddFeature = (type: 'ar' | 'en') => {
    if (type === 'ar') {
      setFormData((prev) => ({ ...prev, featuresAr: [...(prev.featuresAr || []), ''] }));
    } else {
      setFormData((prev) => ({ ...prev, features: [...(prev.features || []), ''] }));
    }
  };

  const handleUpdateFeature = (type: 'ar' | 'en', index: number, value: string) => {
    if (type === 'ar') {
      const updated = [...(formData.featuresAr || [])];
      updated[index] = value;
      setFormData((prev) => ({ ...prev, featuresAr: updated }));
    } else {
      const updated = [...(formData.features || [])];
      updated[index] = value;
      setFormData((prev) => ({ ...prev, features: updated }));
    }
  };

  const handleRemoveFeature = (type: 'ar' | 'en', index: number) => {
    if (type === 'ar') {
      setFormData((prev) => ({
        ...prev,
        featuresAr: prev.featuresAr?.filter((_, i) => i !== index),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        features: prev.features?.filter((_, i) => i !== index),
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Clean up empty features
      const cleaned = {
        ...formData,
        features: (formData.features || []).filter((f) => f.trim() !== ''),
        featuresAr: (formData.featuresAr || []).filter((f) => f.trim() !== ''),
      };
      await onSave(cleaned);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200" dir="rtl">
      <div className="bg-white rounded-2xl border border-[#e7e8eb] shadow-2xl w-full max-w-4xl my-8 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold">
              {isEditing ? `تعديل المنتج: ${formData.nameAr || formData.name}` : 'إضافة منتج جديد للكتالوج'}
            </h3>
            <p className="text-xs text-[#9ba0a6] mt-0.5">
              بيانات المنتج الكيميائي، المواصفات الفنية، أحجام التعبئة والصور
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9ba0a6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#e7e8eb] px-6 bg-[#fafaf8] gap-2 overflow-x-auto text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('basic')}
            className={`py-3 px-4 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'basic' ? 'border-blue-600 text-[#1f3161]' : 'border-transparent text-[#3c4653] hover:text-[#171a1e]'
            }`}
          >
            البيانات الأساسية والتصنيف
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('specs')}
            className={`py-3 px-4 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'specs' ? 'border-blue-600 text-[#1f3161]' : 'border-transparent text-[#3c4653] hover:text-[#171a1e]'
            }`}
          >
            المواصفات الفنية والتعبئة
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('features')}
            className={`py-3 px-4 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'features' ? 'border-blue-600 text-[#1f3161]' : 'border-transparent text-[#3c4653] hover:text-[#171a1e]'
            }`}
          >
            المميزات ونقاط القوة
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('media')}
            className={`py-3 px-4 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'media' ? 'border-blue-600 text-[#1f3161]' : 'border-transparent text-[#3c4653] hover:text-[#171a1e]'
            }`}
          >
            الصور والحالة
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: BASIC INFO */}
          {activeTab === 'basic' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">اسم المنتج (بالعربية) *</label>
                  <input
                    type="text"
                    required
                    value={formData.nameAr || ''}
                    onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl focus:border-blue-500 focus:bg-white"
                    placeholder="مثال: عصامكو ألترا سانيتايز - مطهر المستشفيات"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">اسم المنتج (English) *</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={formData.name || ''}
                    onChange={handleNameChange}
                    className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl focus:border-blue-500 focus:bg-white"
                    placeholder="e.g. Essamco Ultra Sanitize Multi-Surface Disinfectant"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">الرابط الفريد (Slug) *</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={formData.slug || ''}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-mono bg-[#fafaf8] border border-[#e7e8eb] rounded-xl focus:border-blue-500 focus:bg-white"
                    placeholder="essamco-ultra-sanitize"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">التصنيف الكيميائي *</label>
                  <select
                    value={formData.category || categories[0]?.slug || ''}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl focus:border-blue-500 focus:bg-white cursor-pointer"
                  >
                    {categories.length === 0 ? (
                      <option value="">لا توجد تصنيفات (أضف تصنيفاً أولاً)</option>
                    ) : (
                      categories.map((cat) => (
                        <option key={cat._id || cat.slug} value={cat.slug}>
                          {cat.nameAr} ({cat.name})
                        </option>
                      ))
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">العلامة التجارية *</label>
                  <select
                    value={formData.brand || 'essamco'}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl focus:border-blue-500 focus:bg-white cursor-pointer"
                  >
                    {(brands.length > 0
                      ? brands.map((b) => ({ value: b.slug, label: b.nameAr ? `${b.nameAr} (${b.name})` : b.name }))
                      : DEFAULT_BRANDS
                    ).map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3c4653] mb-1">وصف المنتج (بالعربية) *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.descriptionAr || ''}
                  onChange={(e) => setFormData({ ...formData, descriptionAr: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl focus:border-blue-500 focus:bg-white"
                  placeholder="وصف تفصيلي لاستخدامات وتركيبة المنتج وأمانه..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3c4653] mb-1">وصف المنتج (English) *</label>
                <textarea
                  rows={3}
                  required
                  dir="ltr"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl focus:border-blue-500 focus:bg-white"
                  placeholder="Detailed description of product applications, formulation, and safety..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">سطر الكارت (بالعربية)</label>
                  <input
                    value={formData.shortDescriptionAr || ''}
                    onChange={(e) => setFormData({ ...formData, shortDescriptionAr: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl focus:border-blue-500 focus:bg-white"
                    placeholder="سطر واحد يظهر تحت اسم المنتج في الكارت"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">Card line (English)</label>
                  <input
                    dir="ltr"
                    value={formData.shortDescription || ''}
                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#fafaf8] border border-[#e7e8eb] rounded-xl focus:border-blue-500 focus:bg-white"
                    placeholder="One line shown under the product name on the card"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TECHNICAL SPECIFICATIONS & PACKAGING */}
          {activeTab === 'specs' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="p-4 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-4">
                <h4 className="text-xs font-bold text-[#171a1e] border-b border-[#e7e8eb] pb-2">
                  المواصفات الكيميائية والمخبرية (Laboratory Specifications)
                </h4>
                <div className="rounded-xl border border-[#eef0f2] p-3 mb-3">
                  <p className="text-[11px] font-bold text-[#1f3161] mb-2">
                    المواصفات بالعربية (تظهر في الصفحة العربية)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {([
                      ['phLevel', 'الأس الهيدروجيني'],
                      ['dilution', 'التخفيف'],
                      ['color', 'اللون'],
                      ['fragrance', 'العطر'],
                      ['density', 'الكثافة'],
                    ] as const).map(([key, label]) => (
                      <div key={key}>
                        <label className="block text-[11px] font-bold text-[#3c4653] mb-1">{label}</label>
                        <input
                          type="text"
                          dir="rtl"
                          value={(formData.specificationsAr as any)?.[key] || ''}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              specificationsAr: {
                                ...(formData.specificationsAr || {}),
                                [key]: e.target.value,
                              } as any,
                            })
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">الرقم الهيدروجيني (pH Level)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={formData.specifications?.phLevel || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specifications: {
                            ...formData.specifications!,
                            phLevel: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                      placeholder="7.5 ± 0.5"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">نسبة التخفيف القياسية (Dilution)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={formData.specifications?.dilution || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specifications: {
                            ...formData.specifications!,
                            dilution: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                      placeholder="1:50 - 1:100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">الكثافة النوعية (Density)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={formData.specifications?.density || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specifications: {
                            ...formData.specifications!,
                            density: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                      placeholder="1.03 g/cm³"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">اللون والمظهر (Color)</label>
                    <input
                      type="text"
                      value={formData.specifications?.color || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specifications: {
                            ...formData.specifications!,
                            color: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                      placeholder="أزرق زمردي شفاف"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3c4653] mb-1">الرائحة والعطر (Fragrance)</label>
                    <input
                      type="text"
                      value={formData.specifications?.fragrance || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specifications: {
                            ...formData.specifications!,
                            fragrance: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                      placeholder="زهور منعشة / صنوبر"
                    />
                  </div>
                </div>
              </div>

              {/* Pack Sizes */}
              <div className="p-4 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-3">
                <h4 className="text-xs font-bold text-[#171a1e] border-b border-[#e7e8eb] pb-2">
                  أحجام العبوات المتوفرة (Pack Sizes)
                </h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={packSizeInput}
                    onChange={(e) => setPackSizeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddPackSize();
                      }
                    }}
                    placeholder="مثال: 5 لتر جركن أو 200 لتر برميل"
                    className="flex-1 px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={handleAddPackSize}
                    className="px-4 py-2 bg-[#1f3161] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    إضافة حجم
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {formData.packSizes?.map((size, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 text-[#1f3161] border border-[#dbe4e8] text-xs font-medium"
                    >
                      <span>{size}</span>
                      <button
                        type="button"
                        onClick={() => handleRemovePackSize(idx)}
                        className="text-blue-400 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <label className="block text-xs font-bold text-[#3c4653] mb-1">
                    الأحجام بالعربية (سطر لكل حجم، بنفس ترتيب الأحجام الإنجليزية)
                  </label>
                  <textarea
                    rows={3}
                    dir="rtl"
                    value={(formData.packSizesAr || []).join('\n')}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        packSizesAr: e.target.value.split('\n').map((v) => v.trim()).filter(Boolean),
                      })
                    }
                    className="w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-sm focus:border-[#1f3161] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: FEATURES */}
          {activeTab === 'features' && (
            <div className="space-y-4 animate-in fade-in duration-150">

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">الأنواع المتوفرة (مفصولة بفاصلة)</label>
                  <input
                    value={(formData.variants || []).join(', ')}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        variants: e.target.value.split(',').map((v) => v.trim()).filter(Boolean),
                      }))
                    }
                    placeholder="Tropical Fruits, Orchid Bloom, Sea Breeze"
                    className="w-full px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">الأنواع بالعربية</label>
                  <input
                    value={(formData.variantsAr || []).join('، ')}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        variantsAr: e.target.value.split(/[,،]/).map((v) => v.trim()).filter(Boolean),
                      }))
                    }
                    placeholder="فواكه استوائية، زهرة الأوركيد، نسيم البحر"
                    className="w-full px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Arabic Features */}
                <div className="p-4 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-3">
                  <div className="flex items-center justify-between border-b border-[#e7e8eb] pb-2">
                    <span className="text-xs font-bold text-[#171a1e]">المميزات الرئيسية (بالعربية)</span>
                    <button
                      type="button"
                      onClick={() => handleAddFeature('ar')}
                      className="inline-flex items-center gap-1 text-[11px] text-[#1f3161] font-bold hover:underline cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>إضافة ميزة</span>
                    </button>
                  </div>
                  {formData.featuresAr?.map((feat, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        value={feat}
                        onChange={(e) => handleUpdateFeature('ar', idx, e.target.value)}
                        placeholder={`ميزة رقم ${idx + 1}`}
                        className="flex-1 px-3 py-1.5 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature('ar', idx)}
                        className="text-[#9ba0a6] hover:text-red-600 p-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* English Features */}
                <div className="p-4 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-3">
                  <div className="flex items-center justify-between border-b border-[#e7e8eb] pb-2">
                    <span className="text-xs font-bold text-[#171a1e]">Key Features (English)</span>
                    <button
                      type="button"
                      onClick={() => handleAddFeature('en')}
                      className="inline-flex items-center gap-1 text-[11px] text-[#1f3161] font-bold hover:underline cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Feature</span>
                    </button>
                  </div>
                  {formData.features?.map((feat, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        dir="ltr"
                        value={feat}
                        onChange={(e) => handleUpdateFeature('en', idx, e.target.value)}
                        placeholder={`Feature #${idx + 1}`}
                        className="flex-1 px-3 py-1.5 text-xs bg-white border border-[#e7e8eb] rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature('en', idx)}
                        className="text-[#9ba0a6] hover:text-red-600 p-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MEDIA & STATUS */}
          {activeTab === 'media' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="p-4 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-4">
                <h4 className="text-xs font-bold text-[#171a1e] border-b border-[#e7e8eb] pb-2">
                  صورة المنتج الأساسية (Product Primary Image)
                </h4>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-24 h-24 rounded-xl bg-white border border-[#e7e8eb] overflow-hidden relative shrink-0 shadow-sm">
                    <Image
                      src={formData.image || 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957447/u05vo5iuumy6uxqdaorv.jpg'}
                      alt="Product preview"
                      fill
                      className="object-contain p-1"
                    />
                  </div>

                  <div className="space-y-2 flex-1 w-full">
                    <label className="block text-xs font-bold text-[#3c4653]">رابط الصورة (URL)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={formData.image || ''}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-white border border-[#e7e8eb] rounded-xl"
                      placeholder="https://res.cloudinary.com/..."
                    />

                    <div className="pt-1">
                      <label className="inline-flex items-center gap-2 px-3.5 py-2 bg-blue-50 text-[#1f3161] hover:bg-[#eef3f2] rounded-xl text-xs font-bold transition-colors cursor-pointer border border-[#dbe4e8]">
                        <Upload className="w-4 h-4" />
                        <span>{isUploading ? 'جاري الرفع إلى Cloudinary...' : 'رفع صورة من الجهاز'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageFileChange}
                          disabled={isUploading}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Toggles */}
              <div className="p-4 rounded-xl bg-[#fafaf8] border border-[#e7e8eb] space-y-3">
                <h4 className="text-xs font-bold text-[#171a1e] border-b border-[#e7e8eb] pb-2">
                  حالة المنتج والعرض (Status & Availability)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 p-3 bg-white rounded-xl border border-[#e7e8eb] cursor-pointer hover:border-blue-300 transition-colors">
                    <input
                      type="checkbox"
                      checked={!!formData.inStock}
                      onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                      className="w-4 h-4 text-[#1f3161] rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                    />
                    <div>
                      <span className="text-xs font-bold text-[#171a1e] block">متوفر للطلب والمخزون (In Stock)</span>
                      <span className="text-[11px] text-[#6b7480] block">يظهر كمنتج متاح للشحن المباشر</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 bg-white rounded-xl border border-[#e7e8eb] cursor-pointer hover:border-blue-300 transition-colors">
                    <input
                      type="checkbox"
                      checked={!!formData.isFeatured}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                      className="w-4 h-4 text-[#1f3161] rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                    />
                    <div>
                      <span className="text-xs font-bold text-[#171a1e] block">منتج مميز (Featured Product)</span>
                      <span className="text-[11px] text-[#6b7480] block">يحصل على شارة بارزة وأولوية العرض</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#eef0f2]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-[#3c4653] hover:text-[#171a1e] hover:bg-[#f4f5f6] rounded-xl transition-colors cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#1f3161] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-600/20 disabled:opacity-50 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{submitting ? 'جاري الحفظ...' : isEditing ? 'حفظ التعديلات' : 'إضافة المنتج للكتالوج'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
