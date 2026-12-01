'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { BuyingFormat, Product } from '@/types';
import { useFilterStore } from '@/store';
import {
  ShoppingBag,
  Handshake,
  Gavel,
  ArrowRight,
  ShieldCheck,
  Truck,
  FileCheck,
} from 'lucide-react';

interface ProcurementFormatsStripProps {
  products: Product[];
}

export function ProcurementFormatsStrip({
  products,
}: ProcurementFormatsStripProps) {
  const router = useRouter();
  const { resetFilters, setBuyingFormat } = useFilterStore();

  const formats: {
    format: BuyingFormat;
    title: string;
    description: string;
    icon: React.ElementType;
    accent: string;
  }[] = [
    {
      format: 'Buy It Now',
      title: 'Instant Fixed-Price Checkout',
      description:
        'Order critical plant-down spares immediately with same-day dispatch and locked pricing.',
      icon: ShoppingBag,
      accent: 'text-ebayBlue bg-blue-50 border-blue-100',
    },
    {
      format: 'Make an Offer',
      title: 'Direct Bulk & Surplus Negotiation',
      description:
        'Propose volume pricing directly to verified distributors on multi-unit control orders.',
      icon: Handshake,
      accent: 'text-emerald-700 bg-emerald-50 border-emerald-100',
    },
    {
      format: 'Auction',
      title: 'Live Surplus Equipment Auctions',
      description:
        'Place real-time bids on refurbished breakers, servo motors, and lab analyzers.',
      icon: Gavel,
      accent: 'text-amber-700 bg-amber-50 border-amber-100',
    },
  ];

  const handleSelectFormat = (format: BuyingFormat) => {
    resetFilters();
    setBuyingFormat(format);
    router.push('/category/all');
  };

  return (
    <section className="mt-10 space-y-6">
      {/* 3 Procurement Modes */}
      <div className="bg-slate-50/80 rounded-2xl border border-gray-200/80 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ebayBlue">
              PROCUREMENT CHANNELS
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight mt-0.5">
              Browse Entire Inventory by Buying Format
            </h2>
          </div>
          <span className="text-xs font-semibold text-gray-500">
            Select a mode to filter all {products.length} verified listings
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {formats.map((item) => {
            const Icon = item.icon;
            const count = products.filter(
              (p) => p.buyingFormat === item.format
            ).length;

            return (
              <button
                key={item.format}
                type="button"
                onClick={() => handleSelectFormat(item.format)}
                className="text-left bg-white rounded-xl border border-gray-200/90 hover:border-ebayBlue p-5 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 border border-gray-200/80 px-2.5 py-0.5 rounded-md">
                      {count} Listings
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-extrabold text-slate-950 group-hover:text-ebayBlue transition-colors">
                    {item.format} — {item.title}
                  </h3>

                  <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-ebayBlue">
                  <span>Filter {item.format}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Industrial Trust Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center gap-3 bg-white rounded-xl border border-gray-200/80 p-4 shadow-2xs">
          <ShieldCheck className="w-5 h-5 text-ebayBlue shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-slate-900">100% Serial Verified</span>
            <span className="text-gray-500 block">
              Anti-counterfeit inspection &amp; 30-day escrow protection
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white rounded-xl border border-gray-200/80 p-4 shadow-2xs">
          <Truck className="w-5 h-5 text-emerald-600 shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-slate-900">24h Express Dispatch</span>
            <span className="text-gray-500 block">
              Tracked air freight from Chicago, Munich, Tokyo &amp; Pune
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white rounded-xl border border-gray-200/80 p-4 shadow-2xs">
          <FileCheck className="w-5 h-5 text-amber-600 shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-slate-900">Datasheets &amp; Calibration</span>
            <span className="text-gray-500 block">
              NIST/ISO certificates &amp; commercial GST invoices included
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
