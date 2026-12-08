'use client';

import React, { useState, useEffect, useRef } from 'react';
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
import { Product } from '@/types';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ArrowRight,
} from 'lucide-react';

interface CategoryCarouselProps {
  categoryName?: string;
}

export function CategoryCarousel({
  categoryName = 'Electrical Equipment & Supplies',
}: CategoryCarouselProps) {
  const isHydrated = useIsHydrated();
  const router = useRouter();
  const { products } = useProductStore();
  const { formatPrice } = useCurrencyStore();
  const { toggleWatchlist, isWatchlisted } = useWatchlistStore();
  const { showToast } = useUIStore();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);
  const touchStartX = useRef<number | null>(null);

  // Responsive cards-per-view: 1 mobile, 2 tablet, 3 laptop (lg), 4 desktop (xl+)
  useEffect(() => {
    const updateVisible = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setVisibleCount(1);
      } else if (width < 1024) {
        setVisibleCount(2);
      } else if (width < 1280) {
        setVisibleCount(3);
      } else {
        setVisibleCount(4);
      }
    };

    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  const categoryProducts = products.filter(
    (p) => p.category === categoryName || p.category.includes('Electrical')
  );

  // Tripled items for continuous wrap-around scrolling across breakpoints
  const displayItems = React.useMemo(() => {
    if (categoryProducts.length === 0) return [];
    return [
      ...categoryProducts,
      ...categoryProducts,
      ...categoryProducts,
    ];
  }, [categoryProducts]);

  // Auto-advance every 2.8s unless paused by hover/touch
  useEffect(() => {
    if (isHovered || categoryProducts.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % categoryProducts.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [isHovered, categoryProducts.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? categoryProducts.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % categoryProducts.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsHovered(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      if (deltaX > 45) handlePrev();
      else if (deltaX < -45) handleNext();
      touchStartX.current = null;
    }
    setIsHovered(false);
  };

  const handleCardClick = (product: Product) => {
    router.push(productHref(product));
  };

  const handleWatchlist = (e: React.MouseEvent, productId: number) => {
    e.stopPropagation();
    const added = toggleWatchlist(productId);
    showToast(added ? 'Saved to watchlist' : 'Removed from watchlist', 'info');
  };

  if (categoryProducts.length === 0) return null;

  return (
    <section className="max-w-[1560px] w-full mx-auto px-3 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10 select-none overflow-hidden">
      {/* ==================== 1. EYEBROW TAG ==================== */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-3 mb-2">
        <div className="w-8 sm:w-10 h-px bg-gray-300" />
        <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-ebayBlue text-center">
          OEM CERTIFIED INVENTORY
        </span>
        <div className="w-8 sm:w-10 h-px bg-gray-300" />
      </div>

      {/* ==================== 2. TITLE & SUBTITLE ==================== */}
      <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight leading-tight">
          <span className="text-ebayBlue">Electrical Equipment</span> &amp; Supplies
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Factory-tested miniature circuit breakers, industrial contactors, switchgear, and DIN-rail power supplies — verified for instant plant dispatch.
        </p>
      </div>

      {/* ==================== 3. CONTROLS BAR (DOTS + ARROWS) ==================== */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-1.5">
          {categoryProducts.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Jump to electrical item ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === idx
                  ? 'w-5 sm:w-6 bg-ebayBlue'
                  : 'w-1.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gray-300 bg-white hover:border-gray-900 hover:bg-gray-100 flex items-center justify-center transition shadow-2xs cursor-pointer active:scale-95"
            aria-label="Previous card"
          >
            <ChevronLeft className="w-4 h-4 text-gray-700" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gray-300 bg-white hover:border-gray-900 hover:bg-gray-100 flex items-center justify-center transition shadow-2xs cursor-pointer active:scale-95"
            aria-label="Next card"
          >
            <ChevronRight className="w-4 h-4 text-gray-700" />
          </button>
        </div>
      </div>

      {/* ==================== 4. SMOOTH RESPONSIVE CAROUSEL TRACK ==================== */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative overflow-hidden py-3 -mx-1.5 sm:-mx-2 px-1.5 sm:px-2 touch-pan-y"
      >
        <div
          className="flex items-stretch transition-transform duration-700 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
          }}
        >
          {displayItems.map((product, idx) => {
            const isWatched = isHydrated ? isWatchlisted(product.id) : false;
            const isHighlight =
              idx % categoryProducts.length === currentIndex;
            const specsList = Object.entries(product.specs || {}).slice(0, 3);

            return (
              <div
                key={`${product.id}-${idx}`}
                style={{ width: `${100 / visibleCount}%` }}
                className="shrink-0 px-1.5 sm:px-2"
              >
                <div
                  onClick={() => handleCardClick(product)}
                  className={`bg-white rounded-2xl border transition-all duration-300 flex flex-col h-full overflow-hidden cursor-pointer group ${
                    isHighlight
                      ? 'border-ebayBlue shadow-lg ring-2 ring-blue-100 sm:scale-[1.01]'
                      : 'border-gray-200 hover:border-gray-400 hover:shadow-md'
                  }`}
                >
                  {/* Thumbnail Area */}
                  <div className="relative bg-surface overflow-hidden border-b border-gray-100 shrink-0">
                    <ProductIllustration
                      type={product.svgType}
                      category={product.category}
                      className="w-32 h-24 sm:w-40 sm:h-28 group-hover:scale-105 transition-transform duration-300"
                      containerClassName="h-36 sm:h-44 p-2.5 sm:p-3"
                    />

                    {/* Badge Top Left */}
                    <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex flex-col gap-1 items-start">
                      <span className="text-[9px] sm:text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-white/95 text-ebayBlue border border-blue-200 shadow-2xs tracking-wider">
                        ★ OEM SPEC
                      </span>
                      {product.isDeal && (
                        <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-ebayRed text-white leading-none">
                          HOT DEAL
                        </span>
                      )}
                    </div>

                    {/* Wishlist Button Top Right */}
                    <button
                      type="button"
                      onClick={(e) => handleWatchlist(e, product.id)}
                      className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-2xs border border-gray-200 flex items-center justify-center transition active:scale-90 cursor-pointer"
                      aria-label="Save to watchlist"
                    >
                      <Heart
                        className={`w-4 h-4 transition ${
                          isWatched
                            ? 'text-ebayRed fill-ebayRed'
                            : 'text-gray-400 group-hover:text-ebayRed'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between min-w-0">
                    <div className="min-w-0">
                      {/* MPN & Condition Row */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-2">
                        <span className="text-[10px] font-mono font-bold text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200 max-w-full truncate">
                          {product.mpn}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 truncate">
                          {product.condition}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-ebayBlue transition line-clamp-2 leading-snug">
                        {product.title}
                      </h3>

                      {/* Description / Datasheet */}
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                        {product.datasheet}
                      </p>

                      {/* Mini Specs Grid (always aligned across breakpoints) */}
                      <div className="mt-3 pt-2.5 border-t border-gray-100 grid grid-cols-3 gap-1.5 text-[11px] text-gray-600">
                        {specsList.map(([key, val]) => (
                          <div key={key} className="text-center min-w-0">
                            <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold truncate">
                              {key.split(' ')[0]}
                            </span>
                            <span className="font-bold text-gray-800 truncate block">
                              {val}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Row: Price & Circular Action Arrow */}
                    <div className="mt-3.5 sm:mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                          Starting From
                        </span>
                        <span className="text-base sm:text-lg font-extrabold text-gray-900 block truncate">
                          {isHydrated
                            ? formatPrice(product.price)
                            : formatUsdFallback(product.price)}
                        </span>
                      </div>

                      <Link
                        href={productHref(product)}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View ${product.title}`}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition shadow-2xs shrink-0 ${
                          isHighlight
                            ? 'bg-ebayBlue text-white shadow-sm'
                            : 'bg-gray-100 text-gray-700 group-hover:bg-ebayBlue group-hover:text-white'
                        }`}
                      >
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== 5. BOTTOM EXPLORE BUTTON ==================== */}
      <div className="mt-6 sm:mt-8 flex justify-center px-2">
        <Link
          href="/category/electrical-equipment"
          className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-[11px] sm:text-sm px-4 sm:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
        >
          <span>Explore Electrical Equipment</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </Link>
      </div>
    </section>
  );
}
