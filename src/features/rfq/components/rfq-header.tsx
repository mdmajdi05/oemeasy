'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, ClipboardList, ShieldCheck } from 'lucide-react';

export function RfqHeader() {
  return (
    <>
      {/* ==================== BREADCRUMB ==================== */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-ebayBlue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-slate-900">
              Request for Quote (RFQ)
            </span>
          </nav>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Same-Day Enterprise BOM Quoting</span>
          </span>
        </div>
      </div>

      {/* ==================== DARK ARCHITECTURAL RFQ HEADER ==================== */}
      <section className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-7 sm:p-10 lg:p-12 shadow-2xl border border-blue-900/40">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-3.5 shadow-xs">
                <ClipboardList className="w-3.5 h-3.5 text-blue-300" />
                <span>Enterprise BOM &amp; Bulk Sourcing</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight leading-[1.12]">
                Request Formal{' '}
                <span className="text-blue-400">Quotation (RFQ)</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Submit single or multi-line Bill of Materials (BOM) part numbers
                to receive volume pricing, lead times, and a formal commercial
                proforma quotation within 2–4 business hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2.5 shadow-xs">
                <div className="font-mono text-lg font-black text-white leading-none">
                  2–4h
                </div>
                <div className="text-[11px] font-semibold text-slate-300 mt-1">
                  Quote Turnaround
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2.5 shadow-xs">
                <div className="font-mono text-lg font-black text-emerald-400 leading-none">
                  GST / Export
                </div>
                <div className="text-[11px] font-semibold text-slate-300 mt-1">
                  Proforma Invoicing
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
