'use client';

import React from 'react';
import Link from 'next/link';
import { HOW_IT_WORKS_STEPS, HowItWorksStep } from '@/data/home-content';
import { useInView } from '@/lib/use-in-view';
import {
  Search,
  SlidersHorizontal,
  ShieldCheck,
  Truck,
  ArrowRight,
  Workflow,
} from 'lucide-react';

const ICON_MAP: Record<HowItWorksStep['iconName'], React.ElementType> = {
  search: Search,
  sliders: SlidersHorizontal,
  shield: ShieldCheck,
  truck: Truck,
};

interface StepCardProps {
  item: HowItWorksStep;
  side: 'left' | 'right';
}

/** Renders an individual step card connected to the center vertical timeline. */
function StepCard({ item, side }: StepCardProps) {
  const Icon = ICON_MAP[item.iconName];
  const isLeft = side === 'left';

  return (
    <>
      {/* Desktop Connector Arm: Card Edge <-> Center Spine */}
      <div
        aria-hidden="true"
        className={`hidden md:block absolute top-1/2 w-12 h-[2px] -translate-y-1/2 transition-colors z-10 ${
          isLeft
            ? '-right-12 bg-gradient-to-l from-ebayBlue to-blue-300 group-hover:to-ebayBlue'
            : '-left-12 bg-gradient-to-r from-ebayBlue to-blue-300 group-hover:to-ebayBlue'
        }`}
      />

      <div className="relative bg-white rounded-2xl border border-gray-200/90 group-hover:border-ebayBlue p-4 sm:p-6 shadow-xs group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
        {/* Terminal Dot on Card Border */}
        <span
          aria-hidden="true"
          className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-ebayBlue border-2 border-white shadow-xs ${
            isLeft ? '-right-[5px]' : '-left-[5px]'
          }`}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
          <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-ebayBlue group-hover:bg-ebayBlue group-hover:text-white group-hover:border-ebayBlue flex items-center justify-center transition-all duration-300 shadow-2xs">
            <Icon className="w-5 h-5" />
          </div>

          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-ebayBlue bg-blue-50/80 border border-blue-100 px-2.5 py-0.5 rounded-full">
            {item.tag}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-black text-slate-950 group-hover:text-ebayBlue transition-colors mb-2 leading-snug">
          {item.title}
        </h3>

        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          {item.description}
        </p>
      </div>
    </>
  );
}

export function HowItWorksSection() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      id="howItWorksSection"
      className="w-full py-14 sm:py-20 bg-white border-t border-gray-100 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================== CENTERED HEADER ==================== */}
        <div
          className={`max-w-2xl mx-auto text-center flex flex-col items-center mb-14 transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/70 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue mb-3 shadow-2xs">
            <Workflow className="w-3.5 h-3.5 text-ebayBlue" />
            <span>Simple 4-Step Procurement</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            How <span className="text-ebayBlue">oemeasy</span> Works
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mt-2.5 leading-relaxed">
            From exact MPN search to bench-tested dispatch, sourcing critical
            industrial hardware takes just four transparent steps.
          </p>
        </div>

        {/* ==================== VERTICAL CENTER-LINE TIMELINE ==================== */}
        <div className="relative">
          {/* Center Vertical Spine (Desktop: exact middle | Mobile: left rail) */}
          <div
            aria-hidden="true"
            className={`absolute left-4 sm:left-5 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b from-blue-200 via-ebayBlue to-blue-200 transition-transform duration-1000 origin-top ${
              isInView ? 'scale-y-100' : 'scale-y-0'
            }`}
          />

          <div className="space-y-6 sm:space-y-8 md:space-y-10 relative">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={item.step}
                  style={{
                    transitionDelay: isInView ? `${idx * 120}ms` : '0ms',
                  }}
                  className={`relative flex items-center md:justify-between group transition-all duration-700 ease-out ${
                    isInView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                >
                  {/* Step Circle Node on the Vertical Center Line */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 sm:left-5 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-white border-2 border-ebayBlue text-ebayBlue font-black text-[11px] sm:text-xs md:text-sm shadow-md group-hover:bg-ebayBlue group-hover:text-white group-hover:scale-110 transition-all duration-300"
                  >
                    {item.step}
                  </div>

                  {/* Mobile Horizontal Connector Arm (Left rail -> Card) */}
                  <div
                    aria-hidden="true"
                    className="md:hidden absolute left-8 sm:left-10 w-3 sm:w-5 h-[2px] bg-gradient-to-r from-ebayBlue to-blue-300 z-10"
                  />

                  {/* Desktop Left Side Slot */}
                  <div
                    className={`w-full pl-11 sm:pl-14 md:pl-0 md:w-[calc(50%-3rem)] relative ${
                      isLeft ? 'block' : 'hidden md:block md:invisible md:pointer-events-none'
                    }`}
                  >
                    {isLeft && <StepCard item={item} side="left" />}
                  </div>

                  {/* Desktop Right Side Slot */}
                  <div
                    className={`w-full pl-11 sm:pl-14 md:pl-0 md:w-[calc(50%-3rem)] relative ${
                      !isLeft ? 'block' : 'hidden md:block md:invisible md:pointer-events-none'
                    }`}
                  >
                    {!isLeft && <StepCard item={item} side="right" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== BOTTOM ACTION CTA ==================== */}
        <div
          className={`mt-12 flex justify-center transition-all duration-700 delay-300 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Browse All Industrial Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
