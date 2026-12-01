'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  useProductStore,
  useCurrencyStore,
  useWatchlistStore,
  useUIStore,
  useFilterStore,
} from '@/store';
import { ProductIllustration } from '@/components/common/product-illustration';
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
  const { products } = useProductStore();
  const { formatPrice } = useCurrencyStore();
  const { toggleWatchlist, isWatchlisted } = useWatchlistStore();
  const { openProductModal, showToast } = useUIStore();
  const { setCategory } = useFilterStore();

  const [mounted, setMounted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);

  // Responsive items-per-view tracking
  useEffect(() => {
    setMounted(true);
    const updateVisible = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(4);
      }
    };

    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  // Filter products for this specific category
  const categoryProducts = products.filter(
    (p) => p.category === categoryName || p.category.includes('Electrical')
  );

  // Duplicate items to guarantee a continuous smooth infinite track
  const displayItems = React.useMemo(() => {
    if (categoryProducts.length === 0) return [];
    return [
      ...categoryProducts,
      ...categoryProducts,
      ...categoryProducts,
    ];
  }, [categoryProducts]);

  // Automatic slide interval: moves every 2.8 seconds automatically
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

  const handleCardClick = (product: Product) => {
    openProductModal(product.id);
  };

  const handleWatchlist = (e: React.MouseEvent, productId: number) => {
    e.stopPropagation();
    const added = toggleWatchlist(productId);
    showToast(added ? 'Saved to watchlist' : 'Removed from watchlist', 'info');
  };

  const handleExploreClick = () => {
    setCategory('Electrical Equipment & Supplies');
    const grid = document.getElementById('marketplaceSection');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (categoryProducts.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 select-none">
      {/* ==================== 1. EYEBROW TAG ==================== */}
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="w-10 h-px bg-gray-300" />
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-ebayBlue">
          OEM CERTIFIED INVENTORY
        </span>
        <div className="w-10 h-px bg-gray-300" />
      </div>

      {/* ==================== 2. TITLE & SUBTITLE ==================== */}
      <div className="text-center max-w-3xl mx-auto mb-6">
        <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
          <span className="text-ebayBlue">Electrical Equipment</span> &amp; Supplies
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Factory-tested miniature circuit breakers, industrial contactors, switchgear, and DIN-rail power supplies — verified for instant plant dispatch.
        </p>
      </div>

      {/* ==================== 3. TOP-RIGHT ARROWS ==================== */}
      <div className="flex items-center justify-end mb-3">
        {/* Previous / Next Navigation Arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="w-9 h-9 rounded-full border border-gray-300 bg-white hover:border-gray-900 hover:bg-gray-100 flex items-center justify-center transition shadow-2xs cursor-pointer active:scale-95"
            aria-label="Previous card"
          >
            <ChevronLeft className="w-4 h-4 text-gray-700" />
          </button>
          <button
            onClick={handleNext}
            className="w-9 h-9 rounded-full border border-gray-300 bg-white hover:border-gray-900 hover:bg-gray-100 flex items-center justify-center transition shadow-2xs cursor-pointer active:scale-95"
            aria-label="Next card"
          >
            <ChevronRight className="w-4 h-4 text-gray-700" />
          </button>
        </div>
      </div>

      {/* ==================== 4. SMOOTH AUTO-SLIDING CAROUSEL TRACK ==================== */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative overflow-hidden py-4 -mx-2.5 px-2.5"
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
          }}
        >
          {displayItems.map((product, idx) => {
            const isWatched = mounted ? isWatchlisted(product.id) : false;
            // Highlight the active card in view
            const isHighlight =
              idx % categoryProducts.length === currentIndex;
            const specsList = Object.entries(product.specs || {}).slice(0, 3);

            return (
              <div
                key={`${product.id}-${idx}`}
                style={{ width: `${100 / visibleCount}%` }}
                className="shrink-0 px-2.5"
              >
                <div
                  onClick={() => handleCardClick(product)}
                  className={`bg-white rounded-2xl border transition-all duration-300 flex flex-col h-full overflow-hidden cursor-pointer group ${
                    isHighlight
                      ? 'border-ebayBlue shadow-lg ring-2 ring-blue-100 scale-[1.01]'
                      : 'border-gray-200 hover:border-gray-400 hover:shadow-md'
                  }`}
                >
                  {/* Thumbnail Area */}
                  <div className="relative bg-surface overflow-hidden border-b border-gray-100">
                    <ProductIllustration
                      type={product.svgType}
                      category={product.category}
                      className="w-40 h-28 group-hover:scale-105 transition-transform duration-300"
                      containerClassName="h-44 p-3"
                    />

                    {/* Badge Top Left */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-white/95 text-ebayBlue border border-blue-200 shadow-2xs tracking-wider">
                        ★ OEM SPEC
                      </span>
                      {product.isDeal && (
                        <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-ebayRed text-white">
                          HOT DEAL
                        </span>
                      )}
                    </div>

                    {/* Wishlist Button Top Right */}
                    <button
                      type="button"
                      onClick={(e) => handleWatchlist(e, product.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-2xs border border-gray-200 flex items-center justify-center transition active:scale-90 cursor-pointer"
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
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      {/* MPN & Condition Row */}
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="text-[10px] font-mono font-bold text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">
                          {product.mpn}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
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

                      {/* Mini Specs Row */}
                      <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-600">
                        {specsList.map(([key, val]) => (
                          <div key={key} className="text-center">
                            <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold">
                              {key.split(' ')[0]}
                            </span>
                            <span className="font-bold text-gray-800 truncate max-w-[75px] block">
                              {val}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Row: Price & Circular Action Arrow */}
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                          Starting From
                        </span>
                        <span className="text-lg font-extrabold text-gray-900">
                          {mounted
                            ? formatPrice(product.price)
                            : `$${product.price.toFixed(2)}`}
                        </span>
                      </div>

                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition shadow-2xs ${
                          isHighlight
                            ? 'bg-ebayBlue text-white shadow-sm'
                            : 'bg-gray-100 text-gray-700 group-hover:bg-ebayBlue group-hover:text-white'
                        }`}
                      >
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== 5. BOTTOM EXPLORE BUTTON ==================== */}
      <div className="mt-8 text-center">
        <Link
          href="/category/electrical"
          className="inline-flex items-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Explore Electrical Equipment</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
