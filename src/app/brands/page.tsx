'use client';

import React, { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { useProductStore } from '@/store';
import { BRANDS_DIRECTORY_FAQS, OEM_BRANDS } from '@/data/brands-content';
import { BrandAboutFaq } from '@/features/brands/components/brand-about-faq';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

const BRANDS_PER_PAGE = 8;

export default function BrandsPage() {
  const { products } = useProductStore();
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const directoryTopRef = useRef<HTMLElement | null>(null);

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

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBrands.length / BRANDS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * BRANDS_PER_PAGE;
  const paginatedBrands = filteredBrands.slice(
    startIndex,
    startIndex + BRANDS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    const next = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(next);
    directoryTopRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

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

      {/* ==================== BRANDS HERO ==================== */}
      <section className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 pt-8 pb-6 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white py-12 sm:py-16 px-6 sm:px-12 shadow-2xl border border-blue-900/40">
          <div
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 text-xs font-bold text-blue-200 mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              <span>AUTHENTIC INDUSTRIAL MANUFACTURERS</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Verified Industrial <span className="text-blue-400">OEM Brands</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-3xl leading-relaxed">
              Source genuine, factory-tested inventory from the world’s leading manufacturers: Siemens, Allen-Bradley, Fluke, Schneider Electric, ABB, Omron, Keysight, and more. Backed by guaranteed OEM specifications and serial verification.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== FILTER & SEARCH BAR ==================== */}
      <section
        ref={directoryTopRef}
        className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 py-4 w-full scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-4 rounded-2xl border border-gray-200">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar">
            {['All', 'Electrical', 'Automation', 'Test'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setSelectedFilter(tab);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap cursor-pointer ${
                  selectedFilter === tab
                    ? 'bg-ebayBlue text-white shadow-sm'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {tab === 'All' ? 'All Manufacturers' : `${tab} Brands`}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Filter brand or MPN..."
              className="w-full bg-white border border-gray-300 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-ebayBlue focus:ring-1 focus:ring-ebayBlue"
            />
          </div>
        </div>
      </section>

      {/* ==================== BRANDS GRID ==================== */}
      <main className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 py-6 flex-1 w-full space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {paginatedBrands.map((brand) => {
            const activeListings = brandProductCount[brand.name] || 0;
            return (
              <div
                key={brand.name}
                className="flex flex-col justify-between bg-white rounded-2xl border border-gray-200 shadow-xs hover:border-ebayBlue hover:shadow-lg transition-all duration-300 overflow-hidden group"
              >
                <div>
                  {/* Brand Logo Banner */}
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="relative block h-32 sm:h-36 w-full bg-slate-50/75 overflow-hidden border-b border-gray-100"
                  >
                    <Image
                      src={brand.image}
                      alt={`${brand.name} official logo`}
                      width={800}
                      height={400}
                      className="w-full h-full object-contain object-center"
                    />
                    <span className="absolute top-1 right-2 text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-white text-slate-700 border border-gray-200/90 shadow-2xs leading-tight">
                      {brand.badge}
                    </span>
                  </Link>

                  <div className="p-4 pb-0">
                    {/* Brand Title */}
                    <Link href={`/brands/${brand.slug}`} className="block">
                      <h3 className="text-lg font-black text-gray-900 group-hover:text-ebayBlue transition tracking-tight leading-snug">
                        {brand.name}
                      </h3>
                    </Link>

                    <span className="block text-[11px] font-semibold text-ebayBlue mt-0.5 mb-1.5">
                      {brand.category}
                    </span>

                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {brand.description}
                    </p>

                    {/* Popular Part Numbers */}
                    <div className="mt-3 pt-2.5 border-t border-gray-100">
                      <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">
                        Verified MPNs
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {brand.popularParts.map((part) => (
                          <span
                            key={part}
                            className="font-mono text-[10px] font-bold bg-slate-50 text-gray-700 border border-gray-200 px-1.5 py-0.5 rounded-md"
                          >
                            {part}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar: Available Lots & CTA */}
                <div className="px-4 py-3 mt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[9px] uppercase font-bold text-gray-400">
                      In-Stock Inventory
                    </span>
                    <span className="text-xs font-black text-emerald-700 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {activeListings > 0
                          ? `${activeListings} ${
                              activeListings === 1 ? 'Active Lot' : 'Active Lots'
                            }`
                          : 'In Stock'}
                      </span>
                    </span>
                  </div>

                  <Link
                    href={`/brands/${brand.slug}`}
                    className="inline-flex items-center gap-1 bg-gray-100 group-hover:bg-ebayBlue group-hover:text-white text-gray-800 font-bold text-xs px-3.5 py-1.5 rounded-full transition shadow-2xs cursor-pointer shrink-0"
                  >
                    <span>Browse Parts</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Controls */}
        {filteredBrands.length > 0 && totalPages > 1 && (
          <nav
            aria-label="Brands pagination"
            className="flex flex-col items-center justify-center gap-3 pt-2"
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => handlePageChange(safePage - 1)}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-bold text-gray-700 hover:border-ebayBlue hover:text-ebayBlue transition disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-current={safePage === pageNum ? 'page' : undefined}
                  className={`w-11 h-11 rounded-xl text-sm font-bold transition cursor-pointer ${
                    safePage === pageNum
                      ? 'bg-ebayBlue text-white shadow-xs'
                      : 'bg-white border border-gray-200 text-gray-700 hover:border-ebayBlue hover:text-ebayBlue'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                type="button"
                onClick={() => handlePageChange(safePage + 1)}
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-bold text-gray-700 hover:border-ebayBlue hover:text-ebayBlue transition disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm font-medium text-gray-600 text-center">
              Showing{' '}
              <span className="font-bold text-gray-900">
                {startIndex + 1}–{Math.min(startIndex + BRANDS_PER_PAGE, filteredBrands.length)}
              </span>{' '}
              of{' '}
              <span className="font-bold text-gray-900">
                {filteredBrands.length}
              </span>{' '}
              manufacturers
            </p>
          </nav>
        )}

        {filteredBrands.length === 0 && (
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
                setCurrentPage(1);
              }}
              className="mt-4 px-4 py-2 bg-ebayBlue text-white text-xs font-bold rounded-full shadow-xs cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        )}

        <BrandAboutFaq faqs={BRANDS_DIRECTORY_FAQS} />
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
