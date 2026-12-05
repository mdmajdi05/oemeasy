'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { useProductStore } from '@/store';
import { OEM_BRANDS } from '@/data/brands-content';
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Globe2,
  Layers,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

const BRAND_ACCENTS = [
  'from-blue-600 to-indigo-700',
  'from-cyan-600 to-blue-700',
  'from-indigo-600 to-violet-700',
  'from-emerald-600 to-teal-700',
  'from-slate-800 to-blue-900',
  'from-sky-600 to-blue-700',
] as const;

function getBrandInitials(name: string): string {
  const words = name.split(/[\s-]+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export default function BrandsPage() {
  const { products } = useProductStore();
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  // Count active listings per brand
  const brandProductCount = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => {
      map[p.brand] = (map[p.brand] || 0) + 1;
    });
    return map;
  }, [products]);

  // Filtered brands
  const filteredBrands = useMemo(() => {
    return OEM_BRANDS.filter((brand) => {
      if (selectedFilter !== 'All') {
        if (selectedFilter === 'Electrical' && !brand.category.includes('Electrical')) return false;
        if (
          selectedFilter === 'Automation' &&
          !brand.category.includes('Automation') &&
          !brand.category.includes('Motion')
        ) {
          return false;
        }
        if (
          selectedFilter === 'Test' &&
          !brand.category.includes('Test') &&
          !brand.category.includes('Thermal')
        ) {
          return false;
        }
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const nameMatch = brand.name.toLowerCase().includes(q);
        const descMatch = brand.description.toLowerCase().includes(q);
        const partMatch = brand.popularParts.some((part) => part.toLowerCase().includes(q));
        if (!nameMatch && !descMatch && !partMatch) return false;
      }
      return true;
    });
  }, [search, selectedFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* ==================== BREADCRUMBS ==================== */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 py-3">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-ebayBlue transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-gray-900">OEM Brands Directory</span>
          </nav>
        </div>
      </div>

      {/* ==================== ARCHITECTURAL BRANDS HERO ==================== */}
      <section className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 pt-8 pb-6 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-10 sm:py-14 px-6 sm:px-10 lg:px-12 shadow-2xl border border-blue-900/40">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.14] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Ambient Glows */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl pointer-events-none animate-pulse"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none animate-pulse"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 text-xs font-bold text-blue-200 mb-4 shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>CONNECTED OEM SUPPLY ECOSYSTEM</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Verified Industrial{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  OEM Brands
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-3xl leading-relaxed">
                Explore our interconnected network of Tier-1 electrical, automation, and test equipment manufacturers — factory-tested, serial-verified, and ready for 24-hour dispatch.
              </p>
            </div>

            {/* Right Telemetry Summary Card */}
            <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3 bg-white/[0.07] backdrop-blur-xl border border-white/15 rounded-2xl p-4 sm:p-5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                  <Network className="w-4 h-4 text-cyan-300" />
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-black text-white leading-none">
                    {OEM_BRANDS.length} Nodes
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    Connected OEM Brands
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-black text-white leading-none">
                    4-Stage
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    Serial &amp; Bench Testing
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-amber-300" />
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-black text-white leading-none">
                    24 Hours
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    India &amp; UAE Dispatch
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FILTER & SEARCH DOCK ==================== */}
      <section className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 py-3 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/90 backdrop-blur-sm p-3.5 sm:p-4 rounded-2xl border border-gray-200/90 shadow-2xs">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar">
            {['All', 'Electrical', 'Automation', 'Test'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedFilter(tab)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedFilter === tab
                    ? 'bg-gradient-to-r from-ebayBlue to-blue-600 text-white shadow-md scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {tab === 'All' ? 'All Manufacturers' : `${tab} Brands`}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="hidden xl:inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-white border border-gray-200 px-3 py-2 rounded-xl whitespace-nowrap">
              <Layers className="w-3.5 h-3.5 text-ebayBlue" />
              <span>{filteredBrands.length} Connected</span>
            </span>

            {/* Search Input */}
            <div className="relative flex-1 md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter brand or MPN..."
                className="w-full bg-white border border-gray-300 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-ebayBlue/15 transition"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CONNECTED CIRCUIT BRAND NETWORK ==================== */}
      <main className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 py-6 flex-1 w-full">
        {filteredBrands.length > 0 ? (
          <div className="relative rounded-3xl border border-slate-200/80 bg-gradient-to-b from-slate-50/80 via-white to-slate-50/70 p-4 sm:p-8 lg:p-10 overflow-hidden shadow-inner">
            {/* Subtle Blueprint Dot Canvas */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-45 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }}
            />

            {/* Central Root Hub Pill */}
            <div className="relative z-10 flex flex-col items-center mb-8 md:mb-10">
              <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-slate-950 via-blue-950 to-ebayBlue text-white px-5 py-2.5 rounded-full shadow-lg border border-blue-400/30">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-80" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
                </span>
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                <span className="text-xs sm:text-sm font-extrabold tracking-wide">
                  OEMeasy Master Supply Bus
                </span>
                <span className="text-[11px] font-mono bg-white/15 px-2 py-0.5 rounded-full text-cyan-200">
                  {filteredBrands.length} Active Nodes
                </span>
              </div>
              {/* Stem linking Hub Pill into Spine */}
              <div
                aria-hidden="true"
                className="w-[2px] h-7 bg-gradient-to-b from-ebayBlue to-cyan-400"
              />
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_10px_rgba(34,211,238,0.8)]"
              />
            </div>

            {/* Circuit Spine + Compact Connected Cards Stage */}
            <div className="relative z-10 max-w-6xl mx-auto">
              {/* Mobile Left Vertical Rail */}
              <div
                aria-hidden="true"
                className="md:hidden absolute left-3 top-0 bottom-4 w-[2.5px] bg-gradient-to-b from-cyan-400 via-ebayBlue to-blue-200"
              />

              {/* Desktop Central Vertical Power Bus Spine */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-1/2 top-0 bottom-6 w-[3px] -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-ebayBlue to-blue-200 overflow-hidden rounded-full"
              >
                <div className="w-full h-24 bg-gradient-to-b from-transparent via-white to-transparent animate-bus-flow opacity-90" />
              </div>

              {/* Dual-Rail Alternating Connected Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 md:gap-y-7 md:gap-x-32 pl-8 md:pl-0 items-start">
                {filteredBrands.map((brand, idx) => {
                  const activeListings = brandProductCount[brand.name] || 0;
                  const isLeft = idx % 2 === 0;
                  const accent = BRAND_ACCENTS[idx % BRAND_ACCENTS.length];
                  const nodeCode = `NODE-${String(idx + 1).padStart(2, '0')}`;

                  return (
                    <div
                      key={brand.name}
                      className={`relative group ${!isLeft ? 'md:mt-7' : ''}`}
                    >
                      {/* Mobile Left Connector Arm + Dot */}
                      <div
                        aria-hidden="true"
                        className="md:hidden absolute top-10 -left-5 w-5 h-[2.5px] bg-gradient-to-r from-ebayBlue to-cyan-400 group-hover:from-cyan-400 group-hover:to-ebayBlue transition-colors"
                      />
                      <span
                        aria-hidden="true"
                        className="md:hidden absolute top-10 -left-5 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-[2.5px] border-ebayBlue group-hover:border-cyan-500 group-hover:scale-125 transition-all shadow-xs"
                      />

                      {/* Desktop Horizontal Circuit Arm Connecting Card <-> Central Spine */}
                      <div
                        aria-hidden="true"
                        className={`hidden md:block absolute top-10 w-16 h-[3px] transition-all duration-300 ${
                          isLeft
                            ? '-right-16 bg-gradient-to-l from-cyan-400 via-ebayBlue to-blue-300 group-hover:from-cyan-300 group-hover:to-ebayBlue group-hover:shadow-[0_0_8px_rgba(34,211,238,0.6)]'
                            : '-left-16 bg-gradient-to-r from-cyan-400 via-ebayBlue to-blue-300 group-hover:from-cyan-300 group-hover:to-ebayBlue group-hover:shadow-[0_0_8px_rgba(34,211,238,0.6)]'
                        }`}
                      />

                      {/* Central Spine Junction Node */}
                      <span
                        aria-hidden="true"
                        className={`hidden md:flex items-center justify-center absolute top-10 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-[3px] border-ebayBlue group-hover:border-cyan-400 group-hover:scale-125 group-hover:shadow-[0_0_12px_rgba(34,211,238,0.85)] transition-all duration-300 z-20 ${
                          isLeft
                            ? '-right-16 translate-x-1/2'
                            : '-left-16 -translate-x-1/2'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-ebayBlue group-hover:bg-cyan-500 transition-colors" />
                      </span>

                      {/* Card Border Terminal Pin */}
                      <span
                        aria-hidden="true"
                        className={`hidden md:block absolute top-10 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-ebayBlue border-2 border-white shadow-xs z-20 group-hover:bg-cyan-400 transition-colors ${
                          isLeft ? '-right-[5px]' : '-left-[5px]'
                        }`}
                      />

                      {/* Compact Connected Brand Card */}
                      <div className="relative overflow-hidden flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 group-hover:border-ebayBlue shadow-sm group-hover:shadow-[0_16px_36px_-10px_rgba(37,99,235,0.22)] group-hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5">
                        {/* Top Neon Hover Accent Bar */}
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-ebayBlue via-cyan-400 to-emerald-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                        {/* Faint Node Index Watermark */}
                        <span
                          aria-hidden="true"
                          className="absolute top-3 right-4 font-mono text-[10px] font-black tracking-widest text-slate-300 group-hover:text-blue-200 transition-colors select-none"
                        >
                          {nodeCode}
                        </span>

                        <div>
                          {/* Header Row: Monogram Badge + Title */}
                          <div className="flex flex-wrap items-start justify-between gap-2.5 mb-2.5 pr-12">
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accent} text-white font-black text-sm flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 group-hover:-rotate-2 transition-transform duration-300`}
                              >
                                {getBrandInitials(brand.name)}
                              </div>

                              <div className="min-w-0">
                                <Link
                                  href={`/brands/${brand.slug}`}
                                  className="inline-block"
                                >
                                  <h2 className="text-base sm:text-lg font-black text-slate-950 group-hover:text-ebayBlue transition-colors tracking-tight leading-snug">
                                    {brand.name}
                                  </h2>
                                </Link>
                                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 mt-0.5">
                                  <span className="truncate">{brand.category}</span>
                                  <span className="text-slate-300">•</span>
                                  <span className="inline-flex items-center gap-1 text-slate-600 shrink-0">
                                    <Globe2 className="w-3 h-3 text-slate-400" />
                                    <span>{brand.country}</span>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Tier Badge + Description */}
                          <div className="mb-2.5">
                            <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-ebayBlue border border-blue-100 mb-1.5">
                              <Sparkles className="w-2.5 h-2.5" />
                              <span>{brand.badge}</span>
                            </span>
                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                              {brand.description}
                            </p>
                          </div>

                          {/* Popular Part Numbers */}
                          <div className="mt-3 pt-2.5 border-t border-slate-100">
                            <span className="block text-[9px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                              Connected Verified MPNs
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {brand.popularParts.map((part) => (
                                <span
                                  key={part}
                                  className="font-mono text-[10px] font-bold bg-slate-50 group-hover:bg-blue-50/70 text-slate-700 group-hover:text-ebayBlue border border-slate-200/80 group-hover:border-blue-200 px-2 py-0.5 rounded-md transition-colors"
                                >
                                  {part}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Bottom Bar: Inventory Status + CTA */}
                        <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2 shrink-0">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            <span className="text-xs font-black text-emerald-700 flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                              <span>
                                {activeListings > 0
                                  ? `${activeListings} Active ${
                                      activeListings === 1 ? 'Lot' : 'Lots'
                                    }`
                                  : 'Ready for RFQ'}
                              </span>
                            </span>
                          </div>

                          <Link
                            href={`/brands/${brand.slug}`}
                            className="inline-flex items-center gap-1.5 bg-slate-100 group-hover:bg-ebayBlue text-slate-800 group-hover:text-white font-bold text-[11px] px-3.5 py-1.5 rounded-full transition-all shadow-2xs group-hover:shadow-md cursor-pointer"
                          >
                            <span>Browse Parts</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Terminal Ground Node */}
              <div className="hidden md:flex flex-col items-center mt-8">
                <span
                  aria-hidden="true"
                  className="w-3.5 h-3.5 rounded-full bg-ebayBlue border-2 border-white shadow-[0_0_12px_rgba(37,99,235,0.6)]"
                />
                <span className="mt-2 text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  End of OEM Bus •{' '}
                  <Link href="/rfq" className="text-ebayBlue hover:underline">
                    Need Another Brand? Submit RFQ →
                  </Link>
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-gray-200 mt-4">
            <Cpu className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h4 className="text-base font-bold text-gray-800">No Manufacturers Found</h4>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              No matching brands for &ldquo;{search}&rdquo;. Try searching for Siemens, Fluke, Allen-Bradley, or reset the filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedFilter('All');
              }}
              className="mt-4 px-5 py-2.5 bg-ebayBlue hover:bg-ebayBlueHover text-white text-xs font-bold rounded-full shadow-xs cursor-pointer transition"
            >
              Reset Search
            </button>
          </div>
        )}
      </main>

      {/* Modals & Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />

      <Footer />
    </div>
  );
}
