'use client';

import React, { useRef, useState } from 'react';
import { Upload, RotateCcw } from 'lucide-react';
import { uploadImageToCloudinary } from '../../lib/api';
import { arMessage } from '../../lib/adminMessages';

interface ImageFieldProps {
  /** Arabic label shown above the preview, matching the rest of the dashboard. */
  label: string;
  value: string;
  onChange: (url: string) => void;
  /** The image the site shipped with, offered as "restore". */
  fallback?: string;
  hint?: string;
  /** Tailwind height class for the preview box. */
  previewClass?: string;
}

/**
 * One dashboard image slot: preview, upload, and the stored path.
 *
 * The upload goes to POST /api/upload, which validates the bytes and returns a
 * URL the public page can use straight away. Nothing is written into the build,
 * so a replaced photograph shows on the next page load without a rebuild.
 */
export function ImageField({ label, value, onChange, fallback, hint, previewClass }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const shown = value || fallback || '';

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
      setError('الملف ليس صورة مدعومة. المسموح: JPG أو PNG أو WEBP.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('حجم الصورة أكبر من 5 ميجابايت. اختر ملفاً أصغر.');
      return;
    }
    setBusy(true);
    try {
      const token = localStorage.getItem('essamco_admin_token') || '';
      const res = await uploadImageToCloudinary(file, token);
      if (res.success && res.url) {
        onChange(res.url);
      } else {
        setError(arMessage(res.message || 'تعذر رفع الصورة.'));
      }
    } catch (e) {
      setError(arMessage(e instanceof Error ? e.message : 'تعذر رفع الصورة.'));
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div>
      <label className="mb-1 block text-xs font-bold text-[#3c4653]">{label}</label>
      <div className={`relative w-full overflow-hidden rounded-2xl border border-[#e7e8eb] bg-[#f4f5f6] ${previewClass || 'h-56'}`}>
        {shown ? (
          // A plain img: the value can be any URL the admin pasted or uploaded,
          // and a preview must never depend on the image optimiser's allowlist.
          <img src={shown} alt={label} className="h-full w-full object-cover object-center" />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-[#8a929a]">لا توجد صورة</div>
        )}
        {busy && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/60 text-white">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            <span className="text-xs font-semibold">جاري رفع الصورة...</span>
          </div>
        )}
      </div>

      <div className="mt-2 flex items-center gap-2">
        <label className="flex-1 cursor-pointer">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => pick(e.target.files?.[0])}
            disabled={busy}
            className="hidden"
          />
          <span className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#dbe4e8] bg-blue-50 px-3 py-2 text-xs font-bold text-[#1f3161] transition-colors hover:bg-[#eef3f2]">
            <Upload className="h-3.5 w-3.5" />
            رفع صورة جديدة
          </span>
        </label>
        {fallback && value && value !== fallback && (
          <button
            type="button"
            onClick={() => onChange(fallback)}
            className="flex items-center gap-1 rounded-xl bg-[#f4f5f6] px-3 py-2 text-xs font-semibold text-[#3c4653] transition-colors hover:bg-slate-200"
            title="استعادة الصورة الأصلية"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            استعادة
          </button>
        )}
      </div>

      <input
        type="text"
        dir="ltr"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/images/..."
        className="mt-2 w-full rounded-lg border border-[#e7e8eb] px-3 py-2 text-xs text-[#171a1e] focus:border-[#1f3161] focus:outline-none"
      />
      {hint && <p className="mt-1 text-[11px] text-[#8a929a]">{hint}</p>}
      {error && <p className="mt-1 text-[11px] font-semibold text-red-600">{error}</p>}
    </div>
  );
}

export default ImageField;
