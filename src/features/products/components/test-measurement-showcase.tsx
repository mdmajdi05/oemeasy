'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  useProductStore,
  useCurrencyStore,
  useWatchlistStore,
  useUIStore,
} from '@/store';
import { ProductIllustration } from '@/components/common/product-illustration';
import { productHref } from '@/lib/product-routes';
import { useIsHydrated, formatUsdFallback } from '@/lib/use-is-hydrated';
import {
  Sparkles,
  Heart,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Award,
  Flame,
  ChevronLeft,
  ChevronRight,
  ArrowLeftRight,
} from 'lucide-react';

export function TestMeasurementShowcase() {
  const isHydrated = useIsHydrated();
  const router = useRouter();
  const { products } = useProductStore();
  const { formatPrice } = useCurrencyStore();
  const { toggleWatchlist, isWatchlisted } = useWatchlistStore();
  const { showToast } = useUIStore();

  const [heroIndex, setHeroIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Filter products for Test & Measurement
  const testProducts = products.filter(
    (p) =>
      p.category === 'Test & Measurement' ||
      p.category.toLowerCase().includes('test')
  );

  const total = testProducts.length;

  // Continuous auto-sliding timer: automatically slides every 3.0 seconds
  useEffect(() => {
    if (isHovered || total === 0) return;

    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % total);
    }, 3000);

    return () => clearInterval(timer);
  }, [isHovered, total]);

  const handlePrev = () => {
    setHeroIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setHeroIndex((prev) => (prev + 1) % total);
  };

  const handleWatchlist = (e: React.MouseEvent, productId: number) => {
    e.stopPropagation();
    const added = toggleWatchlist(productId);
    showToast(added ? 'Saved to watchlist' : 'Removed from watchlist', 'info');
  };

  if (total === 0) return null;

  // Calculate upcoming 2 instruments for the stacked cards
  const nextIdx1 = (heroIndex + 1) % total;
  const nextIdx2 = (heroIndex + 2) % total;
  const stackedProduct1 = testProducts[nextIdx1];
  const stackedProduct2 = testProducts[nextIdx2];

  return (
    <section className="bg-slate-50/60 border-t border-gray-200 py-10 sm:py-12 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================== 1. EYEBROW TAG ==================== */}
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-10 h-px bg-gray-300" />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-ebayBlue flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-ebayBlue" />
            NIST CALIBRATED INVENTORY
          </span>
          <div className="w-10 h-px bg-gray-300" />
        </div>

        {/* ==================== 2. TITLE & SUBTITLE ==================== */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight leading-tight">
            <span className="text-ebayBlue">Test &amp; Measurement</span> Equipment
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Digital storage oscilloscopes, True-RMS multimeters, infrared thermal cameras, and process calibrators — NIST-traceable and laboratory tested.
          </p>
        </div>

        {/* ==================== 3. TOP NAVIGATION CONTROLS ==================== */}
        <div className="flex items-center justify-end mb-3 max-w-7xl mx-auto px-2">
          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 shadow-2xs flex items-center justify-center transition active:scale-95 cursor-pointer"
              aria-label="Previous instrument"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 shadow-2xs flex items-center justify-center transition active:scale-95 cursor-pointer"
              aria-label="Next instrument"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ==================== 4. ASYMMETRIC AUTO-SLIDING SHOWCASE ==================== */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch max-w-7xl mx-auto"
        >
          {/* ==================== LEFT COLUMN: AUTO-SLIDING HERO CARD ==================== */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-white border-2 border-ebayBlue shadow-xl relative lg:h-[450px]">
            {/* Sliding Track Viewport */}
            <div className="relative w-full h-full overflow-hidden">
              <div
                className="flex transition-transform duration-600 ease-out h-full will-change-transform"
                style={{
                  transform: `translateX(-${heroIndex * 100}%)`,
                }}
              >
                {testProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => router.push(productHref(product))}
                    className="w-full shrink-0 h-full p-5 sm:p-6 flex flex-col justify-between cursor-pointer relative group"
                  >
                    {/* Background Faint Watermark */}
                    <div className="absolute -bottom-3 -right-2 select-none pointer-events-none opacity-[0.05] font-black text-7xl text-slate-900 tracking-tighter leading-none z-0">
                      {product.brand.toUpperCase()}
                    </div>

                    {/* Top Row Badges */}
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-ebayBlue text-white text-[10px] font-black tracking-wide shadow-2xs">
                          <Award className="w-3 h-3" />
                          <span>★ FEATURED INSTRUMENT</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          <span>NIST TRACEABLE</span>
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-gray-700 border border-gray-200">
                          {product.brand}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleWatchlist(e, product.id)}
                        className="w-8 h-8 rounded-full bg-white hover:bg-gray-50 border border-gray-200 shadow-2xs flex items-center justify-center transition hover:scale-105 active:scale-90"
                        aria-label="Save to watchlist"
                      >
                        <Heart
                          className={`w-4 h-4 transition ${
                            isHydrated && isWatchlisted(product.id)
                              ? 'text-ebayRed fill-ebayRed'
                              : 'text-gray-400 group-hover:text-ebayRed'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Compact Visual Illustration Box */}
                    <div className="relative z-10 my-3 flex items-center justify-center bg-surface/70 rounded-2xl border border-gray-100 h-36 sm:h-40 p-2 shadow-2xs">
                      <ProductIllustration
                        type={product.svgType}
                        category={product.category}
                        className="w-44 h-28 sm:w-56 sm:h-36 group-hover:scale-105 transition-transform duration-300 drop-shadow-sm"
                        containerClassName="h-full w-full flex items-center justify-center"
                      />
                    </div>

                    {/* Info Block */}
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                        <span className="font-mono font-bold text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200 text-[10px]">
                          MPN: {product.mpn}
                        </span>
                        <span className="text-emerald-700 font-semibold text-[11px] flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 inline text-emerald-600" />
                          {product.condition}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-gray-900 group-hover:text-ebayBlue transition tracking-tight line-clamp-1 leading-snug">
                        {product.title}
                      </h3>

                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                        {product.datasheet}
                      </p>

                      {/* Specs Chips */}
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {Object.entries(product.specs || {})
                          .slice(0, 2)
                          .map(([key, val]) => (
                            <span
                              key={key}
                              className="text-[10px] font-medium px-2 py-0.5 rounded bg-surface border border-gray-200 text-gray-700"
                            >
                              <strong className="text-gray-900">{key}:</strong> {val}
                            </span>
                          ))}
                      </div>
                    </div>

                    {/* Bottom Row */}
                    <div className="relative z-10 mt-3 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="block text-[9px] uppercase font-bold text-gray-400 tracking-wider">
                          Industrial Price
                        </span>
                        <span className="text-lg sm:text-2xl font-black text-gray-900">
                          {isHydrated ? formatPrice(product.price) : formatUsdFallback(product.price)}
                        </span>
                      </div>

                      <Link
                        href={productHref(product)}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-xs px-4 sm:px-5 py-2 rounded-full transition shadow-md hover:scale-105 active:scale-95 whitespace-nowrap"
                      >
                        <span>View Specifications</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* In-Card Slide Arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md border border-gray-200 flex items-center justify-center transition hover:scale-110 active:scale-90"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md border border-gray-200 flex items-center justify-center transition hover:scale-110 active:scale-90"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* ==================== RIGHT COLUMN: TWO STACKED CARDS (INTERACTIVE SLIDE-TO) ==================== */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5 lg:h-[450px]">
            {/* STACKED CARD 1 */}
            {stackedProduct1 && (
              <div
                onClick={() => setHeroIndex(nextIdx1)}
                className="flex-1 flex flex-col justify-between rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:border-ebayBlue hover:shadow-lg transition-all duration-300 p-4 sm:p-5 cursor-pointer relative group min-h-[195px] lg:h-[215px]"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
                      <Flame className="w-2.5 h-2.5 text-red-600" />
                      <span>HOT DEAL</span>
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                      {stackedProduct1.brand}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold text-ebayBlue bg-blue-50 px-2 py-0.5 rounded-full opacity-80 group-hover:opacity-100 group-hover:bg-ebayBlue group-hover:text-white transition">
                      <ArrowLeftRight className="w-3 h-3" />
                      <span>Slide to Hero</span>
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleWatchlist(e, stackedProduct1.id)}
                      className="w-7 h-7 rounded-full bg-white hover:bg-gray-50 border border-gray-200 shadow-2xs flex items-center justify-center transition active:scale-90"
                      aria-label="Save to watchlist"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition ${
                          isHydrated && isWatchlisted(stackedProduct1.id)
                            ? 'text-ebayRed fill-ebayRed'
                            : 'text-gray-400 group-hover:text-ebayRed'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Body: Split Text & Illustration */}
                <div className="flex items-center justify-between gap-3 my-1">
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-[9px] font-bold text-gray-500 bg-gray-100 px-1 py-0.5 rounded">
                      {stackedProduct1.mpn}
                    </span>
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-ebayBlue transition line-clamp-2 mt-0.5 leading-snug">
                      {stackedProduct1.title}
                    </h4>
                    <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                      {stackedProduct1.datasheet}
                    </p>
                  </div>

                  <div className="w-20 h-16 sm:w-24 sm:h-20 bg-surface rounded-xl border border-gray-100 p-1.5 flex items-center justify-center shrink-0">
                    <ProductIllustration
                      type={stackedProduct1.svgType}
                      category={stackedProduct1.category}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
                      containerClassName="h-full w-full flex items-center justify-center"
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[8px] uppercase font-bold text-gray-400">
                      Starting from
                    </span>
                    <span className="text-base font-black text-gray-900">
                      {isHydrated ? formatPrice(stackedProduct1.price) : formatUsdFallback(stackedProduct1.price)}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1 text-xs font-bold text-ebayBlue group-hover:translate-x-0.5 transition-transform">
                    <span>Click to Slide ⇄</span>
                  </div>
                </div>
              </div>
            )}

            {/* STACKED CARD 2 */}
            {stackedProduct2 && (
              <div
                onClick={() => setHeroIndex(nextIdx2)}
                className="flex-1 flex flex-col justify-between rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:border-ebayBlue hover:shadow-lg transition-all duration-300 p-4 sm:p-5 cursor-pointer relative group min-h-[195px] lg:h-[215px]"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-blue-50 text-ebayBlue border border-blue-200">
                      <ShieldCheck className="w-2.5 h-2.5 text-ebayBlue" />
                      <span>CALIBRATED</span>
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                      {stackedProduct2.brand}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold text-ebayBlue bg-blue-50 px-2 py-0.5 rounded-full opacity-80 group-hover:opacity-100 group-hover:bg-ebayBlue group-hover:text-white transition">
                      <ArrowLeftRight className="w-3 h-3" />
                      <span>Slide to Hero</span>
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleWatchlist(e, stackedProduct2.id)}
                      className="w-7 h-7 rounded-full bg-white hover:bg-gray-50 border border-gray-200 shadow-2xs flex items-center justify-center transition active:scale-90"
                      aria-label="Save to watchlist"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition ${
                          isHydrated && isWatchlisted(stackedProduct2.id)
                            ? 'text-ebayRed fill-ebayRed'
                            : 'text-gray-400 group-hover:text-ebayRed'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Body: Split Text & Illustration */}
                <div className="flex items-center justify-between gap-3 my-1">
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-[9px] font-bold text-gray-500 bg-gray-100 px-1 py-0.5 rounded">
                      {stackedProduct2.mpn}
                    </span>
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-ebayBlue transition line-clamp-2 mt-0.5 leading-snug">
                      {stackedProduct2.title}
                    </h4>
                    <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                      {stackedProduct2.datasheet}
                    </p>
                  </div>

                  <div className="w-20 h-16 sm:w-24 sm:h-20 bg-surface rounded-xl border border-gray-100 p-1.5 flex items-center justify-center shrink-0">
                    <ProductIllustration
                      type={stackedProduct2.svgType}
                      category={stackedProduct2.category}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
                      containerClassName="h-full w-full flex items-center justify-center"
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[8px] uppercase font-bold text-gray-400">
                      Starting from
                    </span>
                    <span className="text-base font-black text-gray-900">
                      {isHydrated ? formatPrice(stackedProduct2.price) : formatUsdFallback(stackedProduct2.price)}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1 text-xs font-bold text-ebayBlue group-hover:translate-x-0.5 transition-transform">
                    <span>Click to Slide ⇄</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ==================== 5. PAGINATION INDICATOR PILLS ==================== */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {testProducts.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                i === heroIndex
                  ? 'w-7 h-2 bg-ebayBlue shadow-xs'
                  : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Jump to instrument ${i + 1}`}
            />
          ))}
        </div>

        {/* ==================== 6. BOTTOM EXPLORE BUTTON ==================== */}
        <div className="mt-8 flex justify-center px-2">
          <Link
            href="/category/test-and-measurement"
            className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-[11px] sm:text-sm px-4 sm:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          >
            <span>Explore Test &amp; Measurement Equipment</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
