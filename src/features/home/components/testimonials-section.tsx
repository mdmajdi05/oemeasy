'use client';

import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '@/data/home-content';
import { useInView } from '@/lib/use-in-view';
import {
  Star,
  Quote,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

export function TestimonialsSection() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.12 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(3);

  // Track responsive cards visible per slide
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1200) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - cardsPerView);
  const safeActiveIndex = Math.min(activeIndex, maxIndex);

  // Smooth automatic carousel progression (pauses on hover)
  useEffect(() => {
    if (isHovered || maxIndex === 0) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);

    return () => clearInterval(timer);
  }, [isHovered, maxIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section
      ref={ref}
      id="testimonialsSection"
      className="w-full py-14 sm:py-20 bg-white border-t border-gray-100 overflow-hidden"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================== CENTERED HEADER ==================== */}
        <div
          className={`max-w-2xl mx-auto text-center flex flex-col items-center mb-12 transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/70 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 mb-3 shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Verified Buyer Reviews</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            Trusted by <span className="text-ebayBlue">Plant Engineers</span>{' '}
            &amp; Procurement Teams
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mt-2.5 leading-relaxed">
            See how industrial maintenance teams, panel builders, and metrology
            labs avoid downtime with verified OEM spares.
          </p>

          {/* Centered Aggregate Rating Pill */}
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-slate-50 border border-gray-200 rounded-2xl sm:rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-bold text-gray-800 shadow-2xs">
            <div className="flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span>4.9 / 5</span>
            <span className="text-gray-400 font-medium">
              • 1,200+ Verified Industrial Orders
            </span>
          </div>
        </div>

        {/* ==================== CONNECTED CARDS TRACK WITH LINE ==================== */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative overflow-hidden py-4 transition-all duration-700 delay-150 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Left & Right Subtle Edge Fades */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-4 sm:w-8 bg-gradient-to-r from-white to-transparent z-20" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-4 sm:w-8 bg-gradient-to-l from-white to-transparent z-20" />

          <div
            className="relative flex transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(-${(safeActiveIndex * 100) / cardsPerView}%)`,
            }}
          >
            {/* Continuous Horizontal Connector Line Across All Cards */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-[2px] bg-gradient-to-r from-blue-200 via-ebayBlue/60 to-blue-200 z-0 pointer-events-none"
            />

            {TESTIMONIALS.map((item, cardIdx) => {
              const isFirst = cardIdx === 0;
              const isLast = cardIdx === TESTIMONIALS.length - 1;

              return (
                <div
                  key={item.id}
                  className="relative shrink-0 px-1.5 sm:px-4 z-10"
                  style={{ width: `${100 / cardsPerView}%` }}
                >
                  {/* Midpoint Connector Node Between Cards */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden md:flex items-center justify-center absolute -right-1.5 top-1/2 -translate-y-1/2 z-20 w-3 h-3 rounded-full bg-white border-2 border-ebayBlue shadow-xs pointer-events-none"
                    >
                      <span className="w-1 h-1 rounded-full bg-ebayBlue animate-ping" />
                    </div>
                  )}

                  <div className="relative h-full bg-white rounded-2xl border border-gray-200/90 hover:border-ebayBlue p-5 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                    {/* Left & Right Terminal Anchor Dots on the Card Border */}
                    {!isFirst && (
                      <span
                        aria-hidden="true"
                        className="absolute -left-[5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-ebayBlue border-2 border-white shadow-xs group-hover:scale-125 transition-transform"
                      />
                    )}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute -right-[5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-ebayBlue border-2 border-white shadow-xs group-hover:scale-125 transition-transform"
                      />
                    )}

                    {/* Subtle Top Gradient Accent on Hover */}
                    <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-ebayBlue to-blue-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />

                    <div>
                      {/* Rating Stars + Quote Icon */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: item.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-4 h-4 text-amber-400 fill-amber-400"
                            />
                          ))}
                        </div>
                        <Quote className="w-6 h-6 text-blue-100 group-hover:text-blue-200 transition-colors" />
                      </div>

                      {/* Verified Order Badge */}
                      <div className="inline-flex items-center gap-1.5 bg-slate-50 border border-gray-200/80 rounded-lg px-2.5 py-1 mb-3.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="font-mono text-[10px] font-bold text-slate-700 truncate">
                          {item.verifiedPart}
                        </span>
                      </div>

                      {/* Quote Text */}
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-6">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    {/* Author Footer */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-900 to-blue-900 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                          {item.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-slate-950 truncate">
                            {item.name}
                          </h4>
                          <p className="text-[11px] text-gray-500 truncate">
                            {item.role} • {item.company}
                          </p>
                        </div>
                      </div>

                      <span
                        className="text-base shrink-0 select-none"
                        title={item.location}
                      >
                        {item.flag}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== CENTERED NAVIGATION & PAGINATION ==================== */}
        {maxIndex > 0 && (
          <div className="flex items-center justify-center gap-4 mt-7">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white hover:bg-ebayBlue hover:text-white hover:border-ebayBlue text-gray-700 flex items-center justify-center transition-all duration-200 shadow-2xs cursor-pointer active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show testimonial group ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    safeActiveIndex === idx
                      ? 'w-7 bg-ebayBlue'
                      : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white hover:bg-ebayBlue hover:text-white hover:border-ebayBlue text-gray-700 flex items-center justify-center transition-all duration-200 shadow-2xs cursor-pointer active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
