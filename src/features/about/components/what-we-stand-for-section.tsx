'use client';

import React, { useState } from 'react';
import { WHAT_WE_STAND_FOR, StandForPillar } from '@/data/about-content';
import { useInView } from '@/lib/use-in-view';
import { Microscope, Layers, Award, ShieldCheck, Compass } from 'lucide-react';

const PILLAR_ICONS: Record<StandForPillar['iconName'], React.ElementType> = {
  microscope: Microscope,
  layers: Layers,
  award: Award,
  shield: ShieldCheck,
};

export function WhatWeStandForSection() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.12 });
  const [activeIdx, setActiveIdx] = useState(0);

  const progressPercent = (activeIdx / (WHAT_WE_STAND_FOR.length - 1)) * 100;

  return (
    <section
      ref={ref}
      id="whatWeStandForSection"
      className="w-full py-14 sm:py-20 bg-slate-50/90 border-t border-b border-gray-200/80 overflow-hidden"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================== CENTERED HEADER ==================== */}
        <div
          className={`max-w-2xl mx-auto text-center flex flex-col items-center mb-12 transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue mb-3 shadow-2xs">
            <Compass className="w-3.5 h-3.5 text-ebayBlue" />
            <span>02 • What We Stand For</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            Our 4 Non-Negotiable{' '}
            <span className="text-ebayBlue">Industrial Standards</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mt-2.5 leading-relaxed">
            Every component listed and shipped through our network is governed
            by four strict engineering and ethical commitments.
          </p>
        </div>

        {/* ==================== CONNECTED CIRCUIT BUS + 4 PILLAR CARDS ==================== */}
        <div className="relative">
          {/* Desktop Animated Horizontal Bus Bar Across Top Nodes */}
          <div
            aria-hidden="true"
            className="hidden lg:block relative mx-auto w-[76%] h-[3px] bg-gray-200 rounded-full mb-0 overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-ebayBlue to-blue-400 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${isInView ? progressPercent : 0}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 relative">
            {WHAT_WE_STAND_FOR.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.iconName];
              const isActive = activeIdx === idx;
              const isPassed = idx <= activeIdx;

              return (
                <div
                  key={pillar.num}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  style={{
                    transitionDelay: isInView ? `${idx * 90}ms` : '0ms',
                  }}
                  className={`flex flex-col items-center cursor-pointer transition-all duration-500 ${
                    isInView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                >
                  {/* Node Circle Sitting on Desktop Circuit Line + Vertical Stem */}
                  <div className="hidden lg:flex flex-col items-center -mt-[23px] mb-0 relative z-10">
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center font-black text-xs border-2 transition-all duration-300 shadow-sm ${
                        isActive
                          ? 'bg-ebayBlue text-white border-ebayBlue scale-115 shadow-blue-500/30 shadow-lg'
                          : isPassed
                            ? 'bg-blue-50 text-ebayBlue border-ebayBlue'
                            : 'bg-white text-gray-500 border-gray-300'
                      }`}
                    >
                      {pillar.num}
                    </div>
                    {/* Vertical Drop Connector Into Card */}
                    <div
                      className={`w-[2px] h-6 transition-colors duration-300 ${
                        isActive ? 'bg-ebayBlue' : 'bg-gray-300'
                      }`}
                    />
                  </div>

                  {/* Card Body */}
                  <div
                    className={`w-full h-full bg-white rounded-2xl border p-6 transition-all duration-300 flex flex-col justify-between relative group ${
                      isActive
                        ? 'border-ebayBlue shadow-xl -translate-y-1 ring-2 ring-blue-500/10'
                        : 'border-gray-200/90 shadow-xs hover:border-ebayBlue/60 hover:shadow-md'
                    }`}
                  >
                    {/* Terminal Dot on Top Center of Card (Desktop) */}
                    <span
                      aria-hidden="true"
                      className={`hidden lg:block absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border-2 border-white shadow-xs transition-colors ${
                        isActive ? 'bg-ebayBlue' : 'bg-gray-300'
                      }`}
                    />

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                            isActive
                              ? 'bg-ebayBlue text-white shadow-md'
                              : 'bg-blue-50 text-ebayBlue border border-blue-100'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-gray-200/80">
                          {pillar.badge}
                        </span>
                      </div>

                      <div className="text-[11px] font-bold text-ebayBlue uppercase tracking-wider mb-1">
                        {pillar.subtitle}
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-slate-950 mb-2 leading-snug">
                        {pillar.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
