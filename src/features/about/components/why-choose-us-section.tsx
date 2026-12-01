'use client';

import React from 'react';
import Link from 'next/link';
import {
  WHY_CHOOSE_ITEMS,
  COMPARISON_ROWS,
  WhyChooseItem,
} from '@/data/about-content';
import { useInView } from '@/lib/use-in-view';
import {
  Zap,
  Handshake,
  Search,
  Globe,
  FileCheck,
  Repeat,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from 'lucide-react';

const WHY_ICONS: Record<WhyChooseItem['iconName'], React.ElementType> = {
  zap: Zap,
  handshake: Handshake,
  search: Search,
  globe: Globe,
  filecheck: FileCheck,
  repeat: Repeat,
};

export function WhyChooseUsSection() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      id="whyChooseUsSection"
      className="w-full py-14 sm:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================== CENTERED HEADER ==================== */}
        <div
          className={`max-w-2xl mx-auto text-center flex flex-col items-center mb-12 transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/70 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>03 • Why Choose Us</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            Why Engineers &amp; Plants Switch to{' '}
            <span className="text-ebayBlue">oemeasy.com</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mt-2.5 leading-relaxed">
            Faster turnaround, flexible pricing formats, and verified lab
            documentation built specifically for industrial procurement.
          </p>
        </div>

        {/* ==================== 6 CONNECTED ADVANTAGE CARDS ==================== */}
        <div className="relative mb-14">
          {/* Subtle Horizontal Connector Lines Across Desktop Rows */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[24%] left-12 right-12 h-[2px] bg-gradient-to-r from-blue-100 via-ebayBlue/35 to-blue-100 z-0 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute bottom-[24%] left-12 right-12 h-[2px] bg-gradient-to-r from-blue-100 via-ebayBlue/35 to-blue-100 z-0 pointer-events-none"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[item.iconName];
              return (
                <div
                  key={item.id}
                  style={{
                    transitionDelay: isInView ? `${idx * 75}ms` : '0ms',
                  }}
                  className={`relative bg-white rounded-2xl border border-gray-200/90 hover:border-ebayBlue p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group ${
                    isInView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                >
                  {/* Side Connector Dots */}
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute -left-[5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white border-2 border-ebayBlue/60 group-hover:border-ebayBlue group-hover:bg-ebayBlue transition-colors"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute -right-[5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white border-2 border-ebayBlue/60 group-hover:border-ebayBlue group-hover:bg-ebayBlue transition-colors"
                  />

                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-ebayBlue group-hover:bg-ebayBlue group-hover:text-white group-hover:border-ebayBlue flex items-center justify-center transition-all duration-300 shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="font-mono text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-slate-950 group-hover:text-ebayBlue transition-colors mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== INTERACTIVE COMPARISON MATRIX ==================== */}
        <div
          className={`max-w-5xl mx-auto bg-slate-50 rounded-3xl border border-gray-200/90 p-6 sm:p-8 shadow-sm transition-all duration-700 delay-200 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-slate-950">
              oemeasy.com vs. Traditional Channels
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Side-by-side procurement speed, pricing flexibility, and risk protection.
            </p>
          </div>

          <div className="space-y-3">
            {/* Column Headers (Desktop) */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-5 pb-2 text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
              <div className="col-span-3">Criteria</div>
              <div className="col-span-5 text-ebayBlue">oemeasy.com Marketplace</div>
              <div className="col-span-4">Traditional Brokers / OEM Wait</div>
            </div>

            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center bg-white rounded-2xl border border-gray-200/80 hover:border-ebayBlue/50 p-4 sm:px-5 transition-all duration-200 shadow-2xs"
              >
                <div className="md:col-span-3 font-extrabold text-xs sm:text-sm text-slate-900">
                  {row.feature}
                </div>

                <div className="md:col-span-5 flex items-start gap-2 text-xs sm:text-sm font-semibold text-slate-800 bg-blue-50/60 border border-blue-100/80 rounded-xl px-3 py-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{row.oemeasy}</span>
                </div>

                <div className="md:col-span-4 flex items-start gap-2 text-xs text-gray-500 px-2 py-1">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{row.traditional}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ==================== BOTTOM ACTION CTAS ==================== */}
        <div
          className={`mt-10 flex flex-wrap items-center justify-center gap-4 transition-all duration-700 delay-300 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Browse Industrial Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/brands"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-ebayBlue transition px-4 py-2"
          >
            <span>Explore 14 Verified OEM Brands</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
