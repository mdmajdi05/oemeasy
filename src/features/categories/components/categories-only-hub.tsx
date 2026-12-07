'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { ProductIllustration } from '@/components/common/product-illustration';
import {
  CATEGORY_DIRECTORY_FAQS,
  CATEGORY_DIVISIONS,
  CategoryDivision,
} from '@/data/categories-content';
import { CategoryAboutFaq } from '@/features/categories/components/category-about-faq';
import { brandToSlug, getBrandBySlug } from '@/data/brands-content';
import { useFilterStore, useProductStore } from '@/store';
import { SvgType } from '@/types';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Gauge,
  Layers,
  Package,
  ShieldCheck,
  Zap,
} from 'lucide-react';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

const DIVISION_VISUALS: Record<
  CategoryDivision['iconName'],
  {
    Icon: React.ElementType;
    ctaLabel: string;
    iconBoxClass: string;
    badgeClass: string;
  }
> = {
  zap: {
    Icon: Zap,
    ctaLabel: 'Explore Electrical Equipment',
    iconBoxClass: 'bg-amber-50 border-amber-200/80 text-amber-700',
    badgeClass: 'text-amber-700',
  },
  cpu: {
    Icon: Cpu,
    ctaLabel: 'Explore Automation & Drives',
    iconBoxClass: 'bg-blue-50 border-blue-200/80 text-ebayBlue',
    badgeClass: 'text-ebayBlue',
  },
  gauge: {
    Icon: Gauge,
    ctaLabel: 'Explore Test & Measurement',
    iconBoxClass: 'bg-emerald-50 border-emerald-200/80 text-emerald-700',
    badgeClass: 'text-emerald-700',
  },
};

const SUBCATEGORY_ILLUSTRATION_MAP: Record<string, SvgType> = {
  MCB: 'mcb',
  MCCB: 'mccb',
  Contactor: 'contactor',
  SMPS: 'smps',
  Relay: 'contactor',
  PLC: 'plc',
  Drive: 'vfd',
  Servo: 'servo',
  Sensor: 'sensor',
  Micro: 'plc',
  Oscilloscope: 'oscilloscope',
  Multimeter: 'multimeter',
  Thermal: 'thermal',
  Calibrator: 'calibrator',
};

export function CategoriesOnlyHub() {
  const router = useRouter();
  const { products } = useProductStore();
  const { resetFilters, setCategory, setSearchQuery } = useFilterStore();

  useEffect(() => {
    setCategory('All');
  }, [setCategory]);

  const handleSubcategoryClick = (division: CategoryDivision, keyword: string) => {
    resetFilters();
    setCategory(division.categoryKey);
    setSearchQuery(keyword);
    router.push(`/category/${division.slug}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* ==================== BREADCRUMB STRIP ==================== */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-gray-500"
          >
            <Link href="/" className="hover:text-ebayBlue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-slate-900">Categories</span>
          </nav>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>3 Engineering Divisions • Serial-Verified</span>
          </span>
        </div>
      </div>

      {/* ==================== DARK ARCHITECTURAL HEADER ==================== */}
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
                <Layers className="w-3.5 h-3.5 text-blue-300" />
                <span>Industrial Catalog Taxonomy</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight leading-[1.12]">
                Browse Hardware by{' '}
                <span className="text-blue-400">Category</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Explore our three core industrial divisions and drill directly into
                specialized switchgear, automation controls, or calibrated test instrumentation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2.5 shadow-xs">
                <div className="font-mono text-lg font-black text-white leading-none">
                  {CATEGORY_DIVISIONS.length}
                </div>
                <div className="text-[11px] font-semibold text-slate-300 mt-1">
                  Engineering Divisions
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2.5 shadow-xs">
                <div className="font-mono text-lg font-black text-blue-400 leading-none">
                  14+
                </div>
                <div className="text-[11px] font-semibold text-slate-300 mt-1">
                  Verified OEM Brands
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2.5 shadow-xs">
                <div className="font-mono text-lg font-black text-emerald-400 leading-none">
                  24h
                </div>
                <div className="text-[11px] font-semibold text-slate-300 mt-1">
                  Express Dispatch
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HORIZONTAL ARCHITECTURAL DIVISION ROWS ==================== */}
      <main className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex-1 space-y-8">
        {CATEGORY_DIVISIONS.map((division) => {
          const visual = DIVISION_VISUALS[division.iconName];
          const Icon = visual.Icon;
          const divisionProducts = products.filter(
            (p) => p.category === division.categoryKey
          );

          return (
            <section
              key={division.id}
              aria-labelledby={`division-${division.id}`}
              className="bg-white rounded-3xl border border-gray-200/90 shadow-xs hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Identity & Division Summary Column */}
                <div className="lg:col-span-5 xl:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-between gap-6 bg-white">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${visual.iconBoxClass}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] font-extrabold text-gray-400 block leading-none">
                            {division.code}
                          </span>
                          <span
                            className={`text-[11px] font-bold uppercase tracking-wide ${visual.badgeClass}`}
                          >
                            {division.accentBadge}
                          </span>
                        </div>
                      </div>

                      <span className="font-mono text-xs font-extrabold text-slate-800 bg-slate-100 border border-gray-200/80 px-3 py-1 rounded-full shrink-0">
                        {divisionProducts.length} SKUs
                      </span>
                    </div>

                    <div>
                      <h2
                        id={`division-${division.id}`}
                        className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-snug"
                      >
                        <Link
                          href={`/category/${division.slug}`}
                          onClick={() => {
                            resetFilters();
                            setCategory(division.categoryKey);
                          }}
                          className="hover:text-ebayBlue transition-colors"
                        >
                          {division.name}
                        </Link>
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 mt-2.5 leading-relaxed">
                        {division.description}
                      </p>
                    </div>

                    {/* Clean Technical Specs Checklist (No Pill Clutter) */}
                    <ul className="space-y-2 pt-1">
                      {division.specsHighlight.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Clean Inline Leading Brands Links */}
                    <div className="pt-3 border-t border-gray-100">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 block mb-2">
                        Leading OEM Brands
                      </span>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        {division.topBrands.map((brandName, bIdx) => {
                          const brandRecord = getBrandBySlug(
                            brandToSlug(brandName)
                          );
                          return (
                            <React.Fragment key={brandName}>
                              {brandRecord ? (
                                <Link
                                  href={`/brands/${brandRecord.slug}`}
                                  className="font-bold text-slate-700 hover:text-ebayBlue hover:underline transition-colors"
                                >
                                  {brandName}
                                </Link>
                              ) : (
                                <span className="font-bold text-slate-700">
                                  {brandName}
                                </span>
                              )}
                              {bIdx < division.topBrands.length - 1 && (
                                <span className="text-gray-300">•</span>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Primary Division CTA */}
                  <div className="pt-2">
                    <Link
                      href={`/category/${division.slug}`}
                      onClick={() => {
                        resetFilters();
                        setCategory(division.categoryKey);
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full transition shadow-xs"
                    >
                      <span>{visual.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Right Hardware Classes / Visual Subcategory Tiles */}
                <div className="lg:col-span-7 xl:col-span-8 p-6 sm:p-8 bg-slate-50/50 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
                      Hardware Classes in this Division
                    </span>
                    <span className="text-[11px] font-medium text-gray-400 hidden sm:inline">
                      Click any class to browse matching inventory
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 flex-1">
                    {division.subcategories.map((sub) => {
                      const svgType =
                        SUBCATEGORY_ILLUSTRATION_MAP[sub.searchKeyword] ?? 'plc';
                      const keywordLower = sub.searchKeyword.toLowerCase();
                      const matchCount = divisionProducts.filter(
                        (p) =>
                          p.title.toLowerCase().includes(keywordLower) ||
                          p.mpn.toLowerCase().includes(keywordLower) ||
                          p.datasheet.toLowerCase().includes(keywordLower)
                      ).length;

                      return (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={() =>
                            handleSubcategoryClick(division, sub.searchKeyword)
                          }
                          className="text-left bg-white rounded-2xl border border-gray-200/90 hover:border-ebayBlue p-4 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group cursor-pointer"
                        >
                          <div className="rounded-xl overflow-hidden border border-gray-100 mb-3">
                            <ProductIllustration
                              type={svgType}
                              category={division.categoryKey}
                              containerClassName="h-24 p-2.5"
                              className="w-28 h-20 group-hover:scale-105 transition-transform duration-200"
                            />
                          </div>

                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-ebayBlue transition-colors leading-snug">
                                {sub.label}
                              </h3>
                              <p className="text-[11px] font-medium text-gray-500 mt-0.5">
                                {matchCount > 0
                                  ? `${matchCount} verified ${matchCount === 1 ? 'listing' : 'listings'}`
                                  : 'Verified division class'}
                              </p>
                            </div>
                            <span className="w-7 h-7 rounded-full bg-slate-50 group-hover:bg-blue-50 text-gray-400 group-hover:text-ebayBlue flex items-center justify-center shrink-0 transition-colors">
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {/* Bottom Cross-Link Strip to Full Products Catalog & Brands */}
        <section className="bg-slate-50 rounded-3xl border border-gray-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-950">
              Prefer browsing all inventory with multi-brand filters?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Open the complete product catalog to filter all {products.length} verified OEM SKUs by MPN, condition, brand, and buying format.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full transition shadow-xs"
            >
              <Package className="w-4 h-4" />
              <span>View All Products</span>
            </Link>
            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-100 text-slate-800 border border-gray-300 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition"
            >
              <span>Browse All Brands</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* About Industrial Categories & Interactive FAQ */}
        <CategoryAboutFaq faqs={CATEGORY_DIRECTORY_FAQS} />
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
