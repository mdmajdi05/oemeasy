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
  ChevronLeft,
  ChevronRight,
  Heart,
  ArrowRight,
  Sparkles,
  Cpu,
  CheckCircle2,
} from 'lucide-react';

export function AutomationShowcaseCarousel() {
  const isHydrated = useIsHydrated();
  const router = useRouter();
  const { products } = useProductStore();
  const { formatPrice } = useCurrencyStore();
  const { toggleWatchlist, isWatchlisted } = useWatchlistStore();
  const { showToast } = useUIStore();

  const [isHovered, setIsHovered] = useState(false);
  const [cardWidth, setCardWidth] = useState(520);
  const [cardGap, setCardGap] = useState(28);

  // Filter products for Industrial Automation & Motion Control
  const automationProducts = products.filter(
    (p) =>
      p.category === 'Industrial Automation & Motion Control' ||
      p.category.includes('Automation')
  );

  const total = automationProducts.length;

  // Tripled array for infinite wrap-around sliding
  const extendedItems = [
    ...automationProducts,
    ...automationProducts,
    ...automationProducts,
  ];

  // Start at the middle set (index = total)
  const [currentIndex, setCurrentIndex] = useState(total > 0 ? total : 0);
  const [enableTransition, setEnableTransition] = useState(true);

  // Responsive sizing tracking
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardWidth(Math.max(296, Math.min(460, window.innerWidth - 28)));
        setCardGap(14);
      } else if (window.innerWidth < 1024) {
        setCardWidth(460);
        setCardGap(22);
      } else {
        setCardWidth(520);
        setCardGap(28);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Continuous auto-sliding timer: advances smoothly every 2.6 seconds
  useEffect(() => {
    if (isHovered || total === 0) return;

    const timer = setInterval(() => {
      setEnableTransition(true);
      setCurrentIndex((prev) => prev + 1);
    }, 2600);

    return () => clearInterval(timer);
  }, [isHovered, total]);

  // Seamless wrap-around boundary check
  useEffect(() => {
    if (total === 0) return;

    if (currentIndex >= total * 2) {
      // Reached the right duplicate boundary: snap back silently to middle copy
      const timer = setTimeout(() => {
        setEnableTransition(false);
        setCurrentIndex(currentIndex - total);
      }, 550);
      return () => clearTimeout(timer);
    } else if (currentIndex < total) {
      // Reached the left duplicate boundary: snap forward silently to middle copy
      const timer = setTimeout(() => {
        setEnableTransition(false);
        setCurrentIndex(currentIndex + total);
      }, 550);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, total]);

  const handlePrev = () => {
    setEnableTransition(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    setEnableTransition(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleWatchlist = (e: React.MouseEvent, productId: number) => {
    e.stopPropagation();
    const added = toggleWatchlist(productId);
    showToast(added ? 'Saved to watchlist' : 'Removed from watchlist', 'info');
  };

  if (total === 0) return null;

  const activeRealIndex = ((currentIndex % total) + total) % total;
  const slotWidth = cardWidth + cardGap;
  const trackOffset = `calc(50% - ${(currentIndex + 0.5) * slotWidth}px)`;

  return (
    <section className="bg-slate-50/70 border-t border-gray-200 py-12 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================== 1. EYEBROW TAG ==================== */}
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-10 h-px bg-gray-300" />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-ebayBlue flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-ebayBlue" />
            GLOBAL AUTOMATION &amp; MOTION
          </span>
          <div className="w-10 h-px bg-gray-300" />
        </div>

        {/* ==================== 2. TITLE & SUBTITLE ==================== */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
            <span className="text-ebayBlue">Industrial Automation</span> &amp; Motion Control
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Programmable logic controllers (PLCs), high-torque variable frequency drives (VFDs), servo systems, and precision sensors — factory-tested and ready for production lines.
          </p>
        </div>

        {/* ==================== 3. TOP NAVIGATION CONTROLS ==================== */}
        <div className="flex items-center justify-end mb-3 max-w-6xl mx-auto px-2">
          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="w-9 h-9 rounded-full bg-white hover:bg-gray-100 text-gray-900 border border-gray-300 shadow-sm flex items-center justify-center transition active:scale-95 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="w-9 h-9 rounded-full bg-white hover:bg-gray-100 text-gray-900 border border-gray-300 shadow-sm flex items-center justify-center transition active:scale-95 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ==================== 4. SMOOTH HORIZONTAL AUTO-SLIDING TRACK ==================== */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-full overflow-hidden py-6"
        >
          {/* Outer Left & Right Arrow Buttons (Tablet/Desktop only so mobile card stays unobstructed) */}
          <button
            onClick={handlePrev}
            className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-xl items-center justify-center transition hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-xs"
            aria-label="Previous card"
          >
            <ChevronLeft className="w-5 h-5 text-gray-800" />
          </button>
          <button
            onClick={handleNext}
            className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-xl items-center justify-center transition hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-xs"
            aria-label="Next card"
          >
            <ChevronRight className="w-5 h-5 text-gray-800" />
          </button>

          {/* Sliding Track */}
          <div
            className={`flex items-center ${
              enableTransition
                ? 'transition-transform duration-500 ease-out will-change-transform'
                : ''
            }`}
            style={{
              transform: `translateX(${trackOffset})`,
            }}
          >
            {extendedItems.map((product, idx) => {
              const diff = idx - currentIndex;
              const isCenter = diff === 0;
              const isImmediateLeft = diff === -1;
              const isImmediateRight = diff === 1;

              // 3D perspective & scale transformation based on distance from center
              let cardTransform = 'perspective(850px) rotateY(0deg) scale(1)';
              let cardOpacity = 1;
              let cardZIndex = 10;

              if (isImmediateLeft) {
                cardTransform = 'perspective(850px) rotateY(24deg) scale(0.87)';
                cardOpacity = 0.82;
                cardZIndex = 5;
              } else if (isImmediateRight) {
                cardTransform = 'perspective(850px) rotateY(-24deg) scale(0.87)';
                cardOpacity = 0.82;
                cardZIndex = 5;
              } else if (diff < -1) {
                cardTransform = 'perspective(850px) rotateY(28deg) scale(0.74)';
                cardOpacity = 0.25;
                cardZIndex = 1;
              } else if (diff > 1) {
                cardTransform = 'perspective(850px) rotateY(-28deg) scale(0.74)';
                cardOpacity = 0.25;
                cardZIndex = 1;
              }

              const transformOrigin =
                diff < 0
                  ? 'right center'
                  : diff > 0
                  ? 'left center'
                  : 'center center';

              return (
                <div
                  key={`${product.id}-${idx}`}
                  style={{
                    width: `${cardWidth}px`,
                    marginRight: `${cardGap}px`,
                    flexShrink: 0,
                    transform: cardTransform,
                    transformOrigin: transformOrigin,
                    opacity: cardOpacity,
                    zIndex: cardZIndex,
                    transition: enableTransition
                      ? 'transform 500ms ease-out, opacity 500ms ease-out'
                      : 'none',
                  }}
                  onClick={() => {
                    if (isCenter) {
                      router.push(productHref(product));
                    } else {
                      setEnableTransition(true);
                      setCurrentIndex(idx);
                    }
                  }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl sm:rounded-[32px] cursor-pointer select-none min-h-[340px] sm:min-h-[320px] sm:h-[320px] ${
                    isCenter
                      ? 'bg-white border-2 border-ebayBlue shadow-2xl ring-4 ring-blue-50/70'
                      : 'bg-white/95 border border-gray-200 shadow-md hover:border-gray-400'
                  }`}
                >
                  {/* Faint Background Watermark */}
                  <div className="absolute -bottom-3 -right-2 select-none pointer-events-none opacity-[0.06] font-black text-5xl sm:text-7xl text-gray-900 tracking-tighter leading-none z-0">
                    {product.brand.toUpperCase()}
                  </div>

                  {/* Top Bar */}
                  <div className="relative z-10 p-3.5 sm:p-5 pb-2 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full bg-slate-900/5 border border-slate-200/80 text-gray-700 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-ebayBlue inline-block" />
                        OEM SPEC
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-ebayBlue text-white shadow-2xs">
                        <Cpu className="w-3 h-3" />
                        <span>{product.brand}</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleWatchlist(e, product.id)}
                      className="w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-gray-200 shadow-2xs flex items-center justify-center transition hover:scale-105 active:scale-90 shrink-0"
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

                  {/* Body: Stacked on Mobile (Larger Visual), Split Row on Desktop */}
                  <div className="relative z-10 px-4 sm:px-5 flex-1 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 my-1.5">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] text-gray-500 mb-1.5">
                        <span className="font-mono font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded border border-gray-200 text-[10px]">
                          {product.mpn}
                        </span>
                        <span className="text-emerald-700 font-semibold text-[11px] flex items-center gap-1 truncate">
                          <CheckCircle2 className="w-3 h-3 inline text-emerald-600 shrink-0" />
                          {product.condition}
                        </span>
                      </div>

                      <h3
                        className={`font-black text-gray-900 group-hover:text-ebayBlue transition line-clamp-2 tracking-tight leading-snug ${
                          isCenter ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                        }`}
                      >
                        {product.title}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1 line-clamp-1 font-medium">
                        {product.datasheet}
                      </p>

                      {isCenter && (
                        <div className="mt-2 hidden sm:flex flex-wrap gap-1.5">
                          {Object.entries(product.specs || {})
                            .slice(0, 2)
                            .map(([key, val]) => (
                              <span
                                key={key}
                                className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-gray-700 border border-gray-200/70"
                              >
                                <strong className="text-gray-900">{key}:</strong> {val}
                              </span>
                            ))}
                        </div>
                      )}
                    </div>

                    <div className="relative w-full sm:w-36 lg:w-40 h-28 sm:h-28 flex items-center justify-center shrink-0 bg-surface/80 rounded-2xl border border-gray-100 p-2.5">
                      <ProductIllustration
                        type={product.svgType}
                        category={product.category}
                        className="w-full h-full group-hover:scale-105 transition-transform duration-300 drop-shadow-sm"
                        containerClassName="h-full w-full"
                      />
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="relative z-10 px-3.5 sm:px-6 py-2.5 sm:py-3 border-t border-gray-100 bg-gray-50/70 flex items-center justify-between gap-2">
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-gray-400 tracking-wider">
                        Starting from
                      </span>
                      <span
                        className={`font-black text-gray-900 ${
                          isCenter ? 'text-base sm:text-2xl' : 'text-sm sm:text-lg'
                        }`}
                      >
                        {isHydrated ? formatPrice(product.price) : formatUsdFallback(product.price)}
                      </span>
                    </div>

                    {isCenter ? (
                      <Link
                        href={productHref(product)}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 sm:gap-1.5 bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-[11px] sm:text-xs px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition shadow-md hover:scale-105 active:scale-95 whitespace-nowrap"
                      >
                        <span>View Specs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <div className="inline-flex items-center gap-1 text-xs font-bold text-ebayBlue group-hover:translate-x-1 transition-transform">
                        <span>Click to View</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== 5. PAGINATION INDICATOR PILLS ==================== */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {automationProducts.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setEnableTransition(true);
                setCurrentIndex(total + i);
              }}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                i === activeRealIndex
                  ? 'w-7 h-2 bg-ebayBlue shadow-xs'
                  : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Jump to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* ==================== 6. BOTTOM EXPLORE BUTTON ==================== */}
        <div className="mt-8 flex justify-center px-2">
          <Link
            href="/category/industrial-automation-motion-control"
            className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-[11px] sm:text-sm px-4 sm:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          >
            <span>Explore Industrial Automation &amp; Motion</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
