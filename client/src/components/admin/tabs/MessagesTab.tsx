'use client';

import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { ContactRecord } from '../../../types';

interface MessagesTabProps {
  messages: ContactRecord[];
  onStatusChange: (id: string, status: ContactRecord['status']) => void;
  onDeleteMessage: (id: string) => void;
  canDelete: boolean;
}

/**
 * The messages the contact page collects. They were stored but had no reader in
 * the dashboard, so a visitor's message could only be seen by querying the API.
 */
export default function MessagesTab({
  messages,
  onStatusChange,
  onDeleteMessage,
  canDelete,
}: MessagesTabProps) {
  const [filter, setFilter] = useState('all');

  const filterOptions = [
    { id: 'all', label: 'الكل' },
    { id: 'unread', label: 'غير مقروءة' },
    { id: 'read', label: 'مقروءة' },
    { id: 'replied', label: 'تم الرد' },
  ];

  const filteredMessages = messages.filter((m) => filter === 'all' || m.status === filter);
  const unread = messages.filter((m) => m.status === 'unread').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-[#e7e8eb] shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#3c4653]">تصفية الرسائل:</span>
          {filterOptions.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                filter === f.id
                  ? 'bg-[#1f3161] text-white shadow-sm'
                  : 'bg-[#f4f5f6] text-[#3c4653] hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-semibold text-[#6b7480]">
          إجمالي الرسائل: <strong className="text-[#171a1e] font-bold">{messages.length}</strong>
          {unread > 0 && (
            <span className="ms-2 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
              {unread} غير مقروءة
            </span>
          )}
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-[#e7e8eb] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-[#fafaf8] border-b border-[#e7e8eb] text-[#3c4653] font-bold">
              <tr>
                <th className="p-3.5">المرسل وبيانات التواصل</th>
                <th className="p-3.5">الموضوع والرسالة</th>
                <th className="p-3.5">التاريخ</th>
                <th className="p-3.5">الحالة</th>
                <th className="p-3.5 text-left">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMessages.map((m) => (
                <tr key={m._id} className="hover:bg-[#fafaf8]/60 transition-colors">
                  <td className="p-3.5">
                    <div className="font-bold text-[#171a1e]">{m.name}</div>
                    <div className="text-[#6b7480] text-[11px]">{m.email}</div>
                    {m.phone && <div className="text-[#9ba0a6] text-[11px] font-mono" dir="ltr">{m.phone}</div>}
                    {m.company && <div className="text-[#1f3161] text-[11px] font-medium">{m.company}</div>}
                  </td>
                  <td className="p-3.5 max-w-md">
                    <span className="font-semibold text-[#171a1e] block">{m.subject || 'رسالة من صفحة التواصل'}</span>
                    {m.message && <p className="text-[#6b7480] text-[11px] whitespace-pre-line mt-0.5">{m.message}</p>}
                  </td>
                  <td className="p-3.5 text-[#6b7480] text-[11px] font-mono whitespace-nowrap">
                    {new Date(m.createdAt).toLocaleString()}
                  </td>
                  <td className="p-3.5">
                    <select
                      value={m.status}
                      onChange={(e) => onStatusChange(m._id, e.target.value as ContactRecord['status'])}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        m.status === 'replied'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : m.status === 'read'
                          ? 'bg-blue-50 text-blue-800 border-blue-300'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      <option value="unread">غير مقروءة</option>
                      <option value="read">مقروءة</option>
                      <option value="replied">تم الرد</option>
                    </select>
                  </td>
                  <td className="p-3.5 text-left">
                    <div className="flex items-center justify-end gap-2">
                      <a
                        href={`mailto:${m.email}?subject=${encodeURIComponent(`رد على رسالتك - عصامكو`)}`}
                        className="px-2.5 py-1.5 rounded-lg bg-[#eef3f2] text-[#1f3161] text-[11px] font-bold hover:bg-[#dbe4e8] transition-colors"
                      >
                        رد بالبريد
                      </a>
                      {canDelete && (
                        <button
                          onClick={() => onDeleteMessage(m._id)}
                          className="p-1.5 rounded-lg text-[#9ba0a6] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          title="حذف الرسالة"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredMessages.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-[#9ba0a6] text-xs">
                    لا توجد رسائل مطابقة لهذا الفلتر.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
