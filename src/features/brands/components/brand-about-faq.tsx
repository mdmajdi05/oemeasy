'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  Headphones,
  HelpCircle,
  ShieldCheck,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import type { BrandCatalogItem } from '@/data/brands-content';
import type { FaqItem } from '@/data/home-content';

interface BrandAboutFaqProps {
  brand?: BrandCatalogItem;
  faqs: FaqItem[];
}

const SOURCING_PILLARS = [
  {
    title: '4-Stage Serial & Seal Inspection',
    description:
      'Every shipment undergoes hologram/package checks, laser-etched MPN verification, and bench testing where applicable.',
    Icon: ShieldCheck,
    accent: 'bg-blue-50 text-ebayBlue border-blue-100',
  },
  {
    title: '24h Express Global Dispatch',
    description:
      'Priority air freight from verified India, UAE, US, EU, and APAC hubs to minimize plant-down downtime.',
    Icon: Truck,
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  },
  {
    title: '30-Day Escrow & GST Invoicing',
    description:
      'Full buyer payment protection plus GST and international commercial invoices on every verified order.',
    Icon: CheckCircle2,
    accent: 'bg-amber-50 text-amber-700 border-amber-100',
  },
] as const;

export function BrandAboutFaq({ brand, faqs }: BrandAboutFaqProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-12 pt-8 border-t border-gray-200">
      {/* ==================== ABOUT BRAND SOURCING SECTION ==================== */}
      <section className="bg-slate-50/80 rounded-3xl border border-gray-200 p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue bg-white border border-blue-100 px-3 py-1 rounded-full shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>About OEM Sourcing</span>
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {brand
                ? `About ${brand.name} Spares on OEMeasy.com`
                : 'About Verified OEM Brands on OEMeasy.com'}
            </h2>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {brand
                ? `OEMeasy.com helps plant maintenance teams, panel builders, and automation integrators source verified ${brand.name} (${brand.category}) hardware originating from ${brand.country}. Popular part series include ${brand.popularParts.join(', ')}, available across Factory Sealed, Open Box, and tested surplus conditions.`
                : 'OEMeasy.com connects manufacturing plants, panel builders, automation integrators, and metrology labs with 14+ leading global industrial OEM brands across electrical switchgear, PLC & motion control, and precision test & measurement equipment.'}
            </p>

            <p className="text-xs text-gray-500 leading-relaxed">
              All brand names and Manufacturer Part Numbers (MPNs) identify listed hardware for compatibility and procurement reference. OEMeasy.com operates as an independent B2B/B2C marketplace and does not imply factory authorization unless separately documented on a listing.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition shadow-sm"
              >
                <Headphones className="w-4 h-4" />
                <span>
                  {brand ? `Contact ${brand.name} Desk` : 'Contact Sourcing Desk'}
                </span>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition"
              >
                <span>Browse All Hardware</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            {SOURCING_PILLARS.map(({ title, description, Icon, accent }) => (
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

      {/* ==================== BRANDS FAQ ACCORDION SECTION ==================== */}
      <section className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-gray-200 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{brand ? `${brand.name} Procurement FAQ` : 'OEM Brands FAQ'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            {brand
              ? `${brand.name} Frequently Asked Questions`
              : 'Frequently Asked Questions About OEM Brands'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 max-w-xl mx-auto">
            Common questions from industrial buyers on authenticity checks, condition
            grades, calibration certificates, and bulk RFQ sourcing.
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
                  aria-controls={`brand-faq-panel-${item.id}`}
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
                  id={`brand-faq-panel-${item.id}`}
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
