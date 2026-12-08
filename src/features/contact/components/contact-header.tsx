'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, MessageSquareText, ShieldCheck } from 'lucide-react';

export function ContactHeader() {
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
            <span className="font-bold text-slate-900">Contact Us</span>
          </nav>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Global Sales &amp; Technical Support Desk</span>
          </span>
        </div>
      </div>

      {/* ==================== DARK ARCHITECTURAL CONTACT HEADER ==================== */}
      <section className="max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-12 sm:py-16 px-6 sm:px-12 shadow-2xl border border-blue-900/40 text-center">
          {/* Subtle Architectural Dot Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Ambient Glows */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-4 shadow-xs">
              <MessageSquareText className="w-3.5 h-3.5 text-blue-300" />
              <span>Direct Sourcing &amp; Support</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.12]">
              Contact <span className="text-blue-400">OEMeasy.com</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
              Whether you need 1 urgent spare or 1,000 units — pricing,
              availability, or technical guidance. Our team is ready to help.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
