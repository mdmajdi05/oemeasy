'use client';

import React, { useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { MainHeader } from '@/components/common/main-header';
import { FilterSidebar } from '@/features/filters/components/filter-sidebar';
import { BrandUrlSync } from '@/features/filters/components/brand-url-sync';
import { ProductGrid } from '@/features/products/components/product-grid';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { useFilterStore, useProductStore, useUIStore } from '@/store';
import { ChevronRight, Sparkles, ShieldCheck, Truck, X } from 'lucide-react';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

import { Category } from '@/types';

interface CategoryConfig {
  name: Category;
  icon: string;
  title: string;
  tagline: string;
  description: string;
  gradient: string;
}

const CATEGORY_MAP: Record<string, CategoryConfig> = {
  'electrical': {
    name: 'Electrical Equipment & Supplies',
    icon: '⚡',
    title: 'Electrical Equipment & Supplies',
    tagline: 'POWER DISTRIBUTION & CIRCUIT PROTECTION',
    description:
      'Miniature circuit breakers (MCBs), contactors, DIN-rail SMPS power supplies, and molded case circuit breakers (MCCBs) for industrial distribution panels.',
    gradient: 'from-slate-950 via-blue-950 to-slate-900',
  },
  'electrical-equipment-supplies': {
    name: 'Electrical Equipment & Supplies',
    icon: '⚡',
    title: 'Electrical Equipment & Supplies',
    tagline: 'POWER DISTRIBUTION & CIRCUIT PROTECTION',
    description:
      'Miniature circuit breakers (MCBs), contactors, DIN-rail SMPS power supplies, and molded case circuit breakers (MCCBs) for industrial distribution panels.',
    gradient: 'from-slate-950 via-blue-950 to-slate-900',
  },
  'automation': {
    name: 'Industrial Automation & Motion Control',
    icon: '⚙️',
    title: 'Industrial Automation & Motion Control',
    tagline: 'PLCS, DRIVES, MOTORS & SENSORS',
    description:
      'High-performance PLCs, variable frequency drives (VFDs), AC servo motors, and inductive proximity sensors engineered for automation cells.',
    gradient: 'from-slate-950 via-blue-950 to-indigo-950',
  },
  'industrial-automation-motion-control': {
    name: 'Industrial Automation & Motion Control',
    icon: '⚙️',
    title: 'Industrial Automation & Motion Control',
    tagline: 'PLCS, DRIVES, MOTORS & SENSORS',
    description:
      'High-performance PLCs, variable frequency drives (VFDs), AC servo motors, and inductive proximity sensors engineered for automation cells.',
    gradient: 'from-slate-950 via-blue-950 to-indigo-950',
  },
  'test-measurement': {
    name: 'Test & Measurement',
    icon: '📊',
    title: 'Test & Measurement Equipment',
    tagline: 'NIST TRACEABLE CALIBRATION',
    description:
      'NIST-traceable 4-channel digital oscilloscopes, true-RMS industrial multimeters, infrared thermal cameras, and documenting process calibrators.',
    gradient: 'from-indigo-950 via-slate-950 to-blue-950',
  },
  'test': {
    name: 'Test & Measurement',
    icon: '📊',
    title: 'Test & Measurement Equipment',
    tagline: 'NIST TRACEABLE CALIBRATION',
    description:
      'NIST-traceable 4-channel digital oscilloscopes, true-RMS industrial multimeters, infrared thermal cameras, and documenting process calibrators.',
    gradient: 'from-indigo-950 via-slate-950 to-blue-950',
  },
  'all': {
    name: 'All' as any,
    icon: '🏭',
    title: 'All Industrial Equipment & Supplies',
    tagline: 'COMPLETE INVENTORY CATALOG',
    description:
      'Search and browse verified OEM inventory across electrical distribution, industrial automation, PLCs, drives, and test & measurement equipment.',
    gradient: 'from-slate-950 via-blue-950 to-slate-900',
  },
  'search': {
    name: 'All' as any,
    icon: '🔍',
    title: 'Search Marketplace Inventory',
    tagline: 'VERIFIED OEM PARTS & SURPLUS',
    description:
      'Browse live listings matching your search criteria across certified manufacturers and distributors.',
    gradient: 'from-slate-950 via-blue-950 to-slate-900',
  },
};

export default function CategoryPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug.toLowerCase() : '';
  const catConfig = CATEGORY_MAP[slug];

  const { setCategory, category } = useFilterStore();
  const { products } = useProductStore();
  const { isMobileFiltersOpen, closeMobileFilters } = useUIStore();

  useEffect(() => {
    if (catConfig && category !== catConfig.name) {
      setCategory(catConfig.name);
    }
  }, [catConfig, category, setCategory]);

  if (!catConfig) {
    return notFound();
  }

  const categoryProducts =
    catConfig.name === ('All' as any)
      ? products
      : products.filter(
          (p) =>
            p.category === catConfig.name || p.category.includes(catConfig.name)
        );

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <BrandUrlSync />
      <ToastContainer />
      <MainHeader />

      {/* ==================== BREADCRUMBS ==================== */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-ebayBlue transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-400">Categories</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-gray-900 flex items-center gap-1.5">
              <span>{catConfig.icon}</span>
              <span>{catConfig.title}</span>
            </span>
          </nav>
        </div>
      </div>

      {/* ==================== DEDICATED CATEGORY HERO ==================== */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 pb-4 w-full">
        <div
          className={`relative rounded-3xl overflow-hidden bg-gradient-to-r ${catConfig.gradient} text-white py-10 sm:py-14 px-6 sm:px-12 shadow-xl border border-blue-900/30 min-h-[260px] flex flex-col justify-center`}
        >
          <div
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1 text-xs font-bold text-blue-200 mb-3 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                <span>{catConfig.tagline}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight flex items-center gap-3">
                <span>{catConfig.icon}</span>
                <span>{catConfig.title}</span>
              </h1>

              <p className="text-slate-300 text-xs sm:text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
                {catConfig.description}
              </p>
            </div>

            {/* Quick Category Stats */}
            <div className="flex items-center gap-4 bg-white/[0.08] border border-white/15 rounded-2xl p-4 sm:p-5 backdrop-blur-md shrink-0">
              <div className="text-center px-3">
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {categoryProducts.length}
                </div>
                <div className="text-[11px] font-semibold text-slate-300">
                  Certified Lots
                </div>
              </div>
              <div className="h-10 w-px bg-white/15" />
              <div className="text-center px-3">
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">
                  100%
                </div>
                <div className="text-[11px] font-semibold text-slate-300">
                  Authentic OEM
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CATEGORY MARKETPLACE GRID ==================== */}
      <main
        id="marketplaceSection"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full"
      >
        <div className="flex flex-col lg:flex-row gap-6">
          <FilterSidebar className="hidden lg:block w-full lg:w-64 xl:w-72 shrink-0" />
          <ProductGrid />
        </div>
      </main>

      {/* Mobile Filters Slide-over */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-black/50 backdrop-blur-xs">
          <div className="relative w-full max-w-xs bg-white h-full overflow-y-auto p-4 flex flex-col shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="font-bold text-gray-900 text-sm">Filters</h3>
              <button
                onClick={closeMobileFilters}
                className="text-gray-500 hover:text-gray-800 p-1 cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar onFilterChange={closeMobileFilters} />
          </div>
          <div className="flex-1" onClick={closeMobileFilters} />
        </div>
      )}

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
