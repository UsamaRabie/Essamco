'use client';

import React from 'react';
import Link from 'next/link';
import { Menu, RefreshCw, Save, Eye } from 'lucide-react';
import { SidebarItem } from './types';

interface TopHeaderProps {
  currentTab: SidebarItem;
  onOpenMobileSidebar: () => void;
  onReload: () => void;
  loadingData: boolean;
  onSave: () => void;
  savingContent: boolean;
}

export default function TopHeader({
  currentTab,
  onOpenMobileSidebar,
  onReload,
  loadingData,
  onSave,
  savingContent,
}: TopHeaderProps) {
  return (
    <header className="bg-white border-b border-[#e7e8eb] sticky top-0 z-30 shadow-sm h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-xl text-[#3c4653] hover:bg-[#f4f5f6] cursor-pointer"
          aria-label="فتح القائمة الجانبية"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#9ba0a6]">لوحة التحكم /</span>
            <h1 className="text-sm sm:text-base font-black text-[#171a1e]">{currentTab.label}</h1>
          </div>
          <p className="text-[11px] text-[#6b7480] hidden sm:block">{currentTab.desc}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onReload}
          disabled={loadingData}
          className="p-2.5 rounded-xl bg-[#fafaf8] hover:bg-[#f4f5f6] text-[#3c4653] border border-[#e7e8eb] transition-colors cursor-pointer"
          title="تحديث البيانات من السيرفر"
        >
          <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin text-[#1f3161]' : ''}`} />
        </button>

        <button
          onClick={onSave}
          disabled={savingContent}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1f3161] hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all cursor-pointer"
        >
          {savingContent ? (
            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Save className="w-3.5 h-3.5" />
          )}
          <span>حفظ ونشر التعديلات</span>
        </button>

        <Link
          href="/ar"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#f4f5f6] hover:bg-slate-200 text-[#3c4653] text-xs font-bold transition-colors"
        >
          <Eye className="w-3.5 h-3.5 text-[#1f3161]" />
          <span>معاينة الموقع</span>
        </Link>
      </div>
    </header>
  );
}
