'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useProductStore } from '@/store';

const HERO_BRAND = 'OEMeasy.com';

type TypingPhase = 'pause-full' | 'deleting' | 'pause-empty' | 'typing';

export function HeroBanner() {
  const { products } = useProductStore();
  const [charCount, setCharCount] = useState(HERO_BRAND.length);
  const [phase, setPhase] = useState<TypingPhase>('pause-full');

  useEffect(() => {
    let delay = 100;

    if (phase === 'pause-full') {
      delay = 1600;
    } else if (phase === 'deleting') {
      delay = 75;
    } else if (phase === 'pause-empty') {
      delay = 350;
    } else if (phase === 'typing') {
      delay = 105;
    }

    const timer = setTimeout(() => {
      if (phase === 'pause-full') {
        setPhase('deleting');
      } else if (phase === 'deleting') {
        if (charCount > 0) {
          setCharCount((prev) => prev - 1);
        } else {
          setPhase('pause-empty');
        }
      } else if (phase === 'pause-empty') {
        setPhase('typing');
      } else if (phase === 'typing') {
        if (charCount < HERO_BRAND.length) {
          setCharCount((prev) => prev + 1);
        } else {
          setPhase('pause-full');
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, phase]);

  const displayedBrand = HERO_BRAND.slice(0, charCount);

  return (
    <section className="max-w-[1560px] w-full mx-auto px-3 sm:px-6 lg:px-8 xl:px-10 pt-3 sm:pt-4 pb-4">
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white p-4 sm:p-8 lg:p-10 shadow-xl border border-blue-900/40">
        {/* Subtle Ambient Glow Effects */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Blueprint Grid Accent */}
        <div
          className="absolute inset-0 opacity-[0.10] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-10">
          {/* Left Content Column */}
          <div className="max-w-2xl xl:max-w-3xl">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-3.5 py-1 text-xs font-semibold text-blue-200 mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Verified OEM Parts • Instant MPN Search • Buyer Protection</span>
            </div>

            {/* Headline with Back-to-Front Typewriter Erase & Retype */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Source Industrial Spares &amp; Automation Faster on{' '}
              <span className="inline-flex items-center align-baseline min-w-[210px] sm:min-w-[260px] lg:min-w-[310px]">
                <span className="bg-gradient-to-r from-blue-400 via-sky-200 to-blue-400 bg-clip-text text-transparent animate-text-shimmer">
                  {displayedBrand}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] sm:w-[4px] h-[0.9em] bg-blue-400 rounded-full ml-1 animate-pulse"
                />
              </span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-slate-300 text-xs sm:text-sm lg:text-base mt-2.5 sm:mt-3 max-w-xl leading-relaxed">
              Buy factory-sealed, open-box, and calibrated surplus equipment
              directly from verified industrial suppliers. Buy It Now, Make an
              Offer, or Bid on surplus lots.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-5 sm:mt-6">
              <Link
                href="/category/electrical-equipment"
                className="bg-white text-slate-900 hover:bg-blue-50 font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition shadow-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                Shop Electrical
              </Link>
              <Link
                href="/category/industrial-automation-motion-control"
                className="bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition shadow-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                Shop Automation &amp; PLCs
              </Link>
              <Link
                href="/category/test-and-measurement"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition backdrop-blur-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                Shop Test Equipment
              </Link>
            </div>
          </div>

          {/* Right Highlights & Metrics Panel */}
          <div className="w-full lg:w-auto lg:min-w-[340px] xl:min-w-[380px] bg-white/[0.06] border border-white/10 rounded-2xl p-4 sm:p-7 backdrop-blur-md shadow-xl shrink-0">
            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 text-center">
              <div className="px-1">
                <div className="text-xl sm:text-3xl font-extrabold text-white">
                  {products.length || 16}+
                </div>
                <div className="text-[10px] sm:text-[11px] font-medium text-slate-300 mt-1 leading-tight">
                  Active OEM SKUs
                </div>
              </div>
              <div className="px-1 border-x border-white/15">
                <div className="text-xl sm:text-3xl font-extrabold text-emerald-400">
                  100%
                </div>
                <div className="text-[10px] sm:text-[11px] font-medium text-slate-300 mt-1 leading-tight">
                  Money Back Guarantee
                </div>
              </div>
              <div className="px-1">
                <div className="text-xl sm:text-3xl font-extrabold text-amber-400">
                  24h
                </div>
                <div className="text-[10px] sm:text-[11px] font-medium text-slate-300 mt-1 leading-tight">
                  Express Dispatch
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
