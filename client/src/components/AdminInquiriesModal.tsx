'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { InquiryRecord } from '../types';
import { fetchInquiriesResult } from '../lib/api';
import { X, Database, RefreshCw, Mail, Phone, Building, Calendar, Package, Clock, ShieldCheck } from 'lucide-react';

interface AdminInquiriesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminInquiriesModal: React.FC<AdminInquiriesModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  // What this panel knows is only what the last read returned. It used to print a
  // cluster name and a "connected" badge whether or not anything had been read.
  const [check, setCheck] = useState<{
    ok: boolean;
    total: number | null;
    at: string | null;
    message: string | null;
  }>({ ok: false, total: null, at: null, message: null });

  const loadInquiries = async () => {
    setLoading(true);
    const token = typeof window !== 'undefined' ? localStorage.getItem('essamco_admin_token') || undefined : undefined;
    const result = await fetchInquiriesResult(token);
    setInquiries(result.data);
    setCheck({
      ok: result.ok,
      total: result.total,
      at: result.ok ? new Date().toLocaleTimeString() : null,
      message: result.ok ? null : result.message || 'The inbox could not be read.',
    });
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      loadInquiries();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-5xl bg-white rounded-[24px] shadow-2xl overflow-hidden border border-[#e7e8eb] my-8 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#1f3161] text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold flex items-center gap-2">
                <span>Inquiries Portal</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                    check.ok
                      ? 'bg-emerald-900/80 text-emerald-300 border-emerald-700'
                      : 'bg-amber-900/60 text-amber-200 border-amber-700'
                  }`}
                >
                  {check.ok ? `read ${check.at}` : 'not checked'}
                </span>
              </h2>
              <p className="text-[11px] text-[#9ba0a6]">
                Quotations and procurement requests submitted through the site
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadInquiries}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title="Read the inbox again from the API"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-sky-400' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#9ba0a6] hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          
          <div className="flex justify-between items-center text-xs text-[#6b7480]">
            <span>
              {check.ok ? (
                <>
                  Records read from the API:{' '}
                  <strong className="text-[#171a1e]">{inquiries.length}</strong>
                  {check.total !== null && check.total !== inquiries.length ? ` of ${check.total}` : ''}
                </>
              ) : (
                'No records read.'
              )}
            </span>
            {check.ok ? (
              <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Read from the Essamco API at {check.at}
              </span>
            ) : (
              <span className="text-[11px] text-amber-600 font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                {check.message || 'Nothing has been read yet.'}
              </span>
            )}
          </div>

          {loading && (
            <div className="py-16 text-center">
              <div className="inline-block w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mb-2" />
              <p className="text-xs text-[#6b7480] font-medium">Fetching inquiries from MongoDB...</p>
            </div>
          )}

          {!loading && inquiries.length === 0 && (
            <div className="py-16 text-center bg-[#fafaf8] rounded-2xl border border-[#e7e8eb]">
              <p className="text-sm font-semibold text-[#3c4653]">
                {check.ok ? 'No inquiries recorded yet.' : 'The inbox could not be read.'}
              </p>
              <p className="text-xs text-[#9ba0a6] mt-1">
                {check.ok
                  ? 'A quote request submitted on the site appears here on the next read.'
                  : check.message || 'Press Refresh to try again.'}
              </p>
            </div>
          )}

          {!loading && inquiries.length > 0 && (
            <div className="space-y-3.5">
              {inquiries.map((inq) => (
                <div
                  key={inq._id}
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-[#e7e8eb] shadow-2xs hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#171a1e] flex items-center gap-2">
                        <span>{inq.fullName}</span>
                        {inq.company && (
                          <span className="text-xs font-normal text-[#6b7480] flex items-center gap-1">
                            <Building className="w-3.5 h-3.5" />
                            {inq.company}
                          </span>
                        )}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#3c4653] mt-1">
                        <span className="flex items-center gap-1 hover:text-[#1f3161]">
                          <Mail className="w-3.5 h-3.5 text-[#9ba0a6]" />
                          <a href={`mailto:${inq.email}`}>{inq.email}</a>
                        </span>
                        <span className="flex items-center gap-1 text-[#3c4653] font-semibold" dir="ltr">
                          <Phone className="w-3.5 h-3.5 text-[#9ba0a6]" />
                          <a href={`tel:${inq.phone}`}>{inq.phone}</a>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        inq.status === 'quoted'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {inq.status}
                      </span>
                    </div>
                  </div>

                  <div className="bg-[#fafaf8] p-3 rounded-xl border border-[#eef0f2] text-xs space-y-1">
                    <div className="flex items-center justify-between text-[#3c4653]">
                      <span className="font-semibold flex items-center gap-1 text-blue-800">
                        <Package className="w-3.5 h-3.5" />
                        {inq.productName || 'General Quotation'}
                      </span>
                      <span className="font-mono text-[#6b7480]">{inq.quantityNeeded}</span>
                    </div>
                    <p className="text-[#3c4653] pt-1 leading-relaxed">
                      &quot;{inq.message}&quot;
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-[#9ba0a6] font-mono pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(inq.createdAt).toLocaleString()}
                    </span>
                    <span>MongoDB _id: {inq._id}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-[#fafaf8] border-t border-[#e7e8eb] flex justify-between items-center text-xs text-[#6b7480]">
          <span>{check.ok ? `Read from the Essamco API at ${check.at}` : 'Not connected'}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1f3161] text-white rounded-lg font-bold hover:bg-slate-800 text-xs"
          >
            Close Portal
          </button>
        </div>

      </div>
    </div>
  );
};
