'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Headphones,
  HelpCircle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import type { CategoryDivision } from '@/data/categories-content';
import type { FaqItem } from '@/data/home-content';

interface CategoryAboutFaqProps {
  division?: CategoryDivision;
  faqs: FaqItem[];
}

const CATEGORY_PILLARS = [
  {
    title: '4-Stage Physical & Serial Verification',
    description:
      'Every electrical breaker, PLC controller, drive, and meter undergoes serial lookup, housing seal inspection, and condition verification before shipping.',
    Icon: ShieldCheck,
    accent: 'text-ebayBlue bg-blue-50 border-blue-100',
  },
  {
    title: 'Exact Rating & Hardware Class Matching',
    description:
      'Listings display full Manufacturer Part Numbers (MPNs), breaking capacities, coil voltages, I/O specs, and calibration status to prevent fitment mismatches.',
    Icon: CheckCircle2,
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-100',
  },
  {
    title: '24h Dispatch & GST Commercial Invoicing',
    description:
      'In-stock spares ship via insured express air from regional hubs with formal GST / commercial invoices and 30-day Escrow Buyer Protection.',
    Icon: Truck,
    accent: 'text-indigo-700 bg-indigo-50 border-indigo-100',
  },
] as const;

export function CategoryAboutFaq({ division, faqs }: CategoryAboutFaqProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-12 pt-8 border-t border-gray-200">
      {/* ==================== ABOUT CATEGORIES SOURCING ==================== */}
      <section className="bg-slate-50/80 rounded-3xl border border-gray-200 p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue bg-white border border-blue-100 px-3 py-1 rounded-full shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>About Industrial Categories</span>
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {division
                ? `About ${division.name} on OEMeasy.com`
                : 'About Hardware Categories on OEMeasy.com'}
            </h2>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {division
                ? `${division.description} OEMeasy.com supplies verified ${division.name.toLowerCase()} from leading OEMs including ${division.topBrands.join(', ')} across Factory Sealed, Open Box, and bench-tested surplus conditions.`
                : 'OEMeasy.com organizes factory maintenance spares, panel-building hardware, automation controllers, and lab instrumentation into three verified engineering divisions—making it fast for engineers and buyers to locate exact MPN replacements and avoid downtime.'}
            </p>

            <p className="text-xs text-gray-500 leading-relaxed">
              All brand names and Manufacturer Part Numbers (MPNs) identify listed hardware for engineering compatibility and procurement reference. OEMeasy.com operates as an independent industrial marketplace and does not imply factory authorization unless explicitly stated on a SKU.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition shadow-sm"
              >
                <Headphones className="w-4 h-4" />
                <span>Contact Sourcing Desk</span>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition"
              >
                <span>Browse All Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            {CATEGORY_PILLARS.map(({ title, description, Icon, accent }) => (
              <div
                key={title}
                className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs"
              >
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900">{title}</h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CATEGORY FAQ ACCORDION ==================== */}
      <section className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-gray-200 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>
              {division
                ? `${division.name} FAQ`
                : 'Hardware Categories FAQ'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            {division
              ? `${division.name} Frequently Asked Questions`
              : 'Frequently Asked Questions About Hardware Categories'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 max-w-xl mx-auto">
            Answers for procurement teams and engineers on division coverage,
            part compatibility, calibration status, and verified dispatch.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-ebayBlue/60 shadow-md ring-1 ring-blue-500/10'
                    : 'border-gray-200/90 shadow-2xs hover:border-gray-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`category-faq-panel-${item.id}`}
                  className="w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-3 text-left cursor-pointer group"
                >
                  <span
                    className={`text-sm sm:text-[15px] font-bold leading-snug transition-colors ${
                      isOpen
                        ? 'text-ebayBlue'
                        : 'text-slate-900 group-hover:text-ebayBlue'
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-blue-50 text-ebayBlue rotate-180'
                        : 'bg-slate-50 text-gray-500 group-hover:bg-blue-50 group-hover:text-ebayBlue'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <div
                  id={`category-faq-panel-${item.id}`}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-6 pb-4 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
