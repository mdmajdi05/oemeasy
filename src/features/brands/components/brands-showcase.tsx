'use client';

import React from 'react';
import Link from 'next/link';
import { OEM_BRANDS } from '@/data/brands-content';
import { useProductStore } from '@/store';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export function BrandsShowcase() {
  const { products } = useProductStore();

  // Calculate live inventory count per brand from products store
  const brandCountMap = React.useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => {
      const b = p.brand;
      if (b) {
        map[b] = (map[b] || 0) + 1;
      }
    });
    return map;
  }, [products]);

  const marqueeList = [...OEM_BRANDS, ...OEM_BRANDS];

  return (
    <section className="w-full py-10 sm:py-14 bg-white border-t border-b border-gray-100 overflow-hidden">
      <style jsx>{`
        @keyframes brandInfiniteScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .brand-track {
          display: flex;
          width: max-content;
          animation: brandInfiniteScroll 42s linear infinite;
          will-change: transform;
        }
        .brand-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* ==================== HEADER SECTION ==================== */}
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 border border-blue-200/60 rounded-full px-3.5 py-1 text-xs font-bold text-blue-700 mb-2.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-ebayBlue animate-pulse" />
            <span>AUTHENTIC INDUSTRIAL OEMS</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight leading-tight">
            Verified Global <span className="text-ebayBlue">OEM Brands</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed text-center">
            Factory-tested PLCs, circuit breakers, drives, and calibration instruments sourced directly from world-leading industrial engineering brands.
          </p>
        </div>
      </div>

      {/* ==================== INFINITE MOTION TRACK ==================== */}
      <div className="relative w-full group">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-6 sm:w-20 lg:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 sm:w-20 lg:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

        <div className="brand-track py-2 px-3 sm:px-4 gap-3.5 sm:gap-5">
          {marqueeList.map((brand, idx) => {
            const count = brandCountMap[brand.name] || 0;
            return (
              <div
                key={`${brand.slug}-${idx}`}
                className="w-[272px] sm:w-[340px] shrink-0 bg-white rounded-2xl border border-gray-200/90 hover:border-ebayBlue p-4 sm:p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group/card relative overflow-hidden text-left"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-ebayBlue to-blue-500 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xl select-none" title={brand.country}>
                        {brand.flag}
                      </span>
                      <span className="text-xs font-semibold text-gray-500">
                        {brand.country}
                      </span>
                    </div>

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-gray-700 border border-gray-200/80">
                      {brand.badge}
                    </span>
                  </div>

                  <Link href={`/brands/${brand.slug}`} className="inline-block">
                    <h3 className="text-lg sm:text-xl font-black text-gray-900 group-hover/card:text-ebayBlue transition-colors tracking-tight">
                      {brand.name}
                    </h3>
                  </Link>

                  <span className="block text-xs font-semibold text-blue-600/90 mb-2">
                    {brand.category}
                  </span>

                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-3.5">
                    {brand.description}
                  </p>

                  <div className="pt-2.5 border-t border-gray-100">
                    <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1.5">
                      Verified MPNs
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {brand.popularParts.slice(0, 3).map((mpn) => (
                        <span
                          key={mpn}
                          className="font-mono text-[10px] font-bold bg-slate-50 text-gray-700 border border-gray-200 px-2 py-0.5 rounded-md"
                        >
                          {mpn}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-xs font-bold text-gray-800">
                      {count > 0 ? `${count} Active SKUs` : '100% Tested'}
                    </span>
                  </div>

                  <Link
                    href={`/brands/${brand.slug}`}
                    className="inline-flex items-center gap-1 bg-gray-100 group-hover/card:bg-ebayBlue group-hover/card:text-white text-gray-800 font-bold text-xs px-3 py-1.5 rounded-full transition shadow-2xs cursor-pointer"
                  >
                    <span>Browse Parts</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== REDIRECT BUTTON TO BRANDS PAGE ==================== */}
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex justify-center">
        <Link
          href="/brands"
          className="inline-flex items-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Explore All {OEM_BRANDS.length} OEM Brands</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
