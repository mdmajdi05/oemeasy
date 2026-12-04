'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useInView } from '@/lib/use-in-view';
import { Info, Globe2, Cpu, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export function AboutSection() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      id="aboutSection"
      className="w-full py-14 sm:py-20 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/50 border-t border-gray-100 overflow-hidden"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* ==================== LEFT COLUMN: ABOUT CONTENT ==================== */}
          <div
            className={`lg:col-span-6 transition-all duration-700 ease-out ${
              isInView
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Eyebrow Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/70 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue mb-4 shadow-2xs">
              <Info className="w-3.5 h-3.5 text-ebayBlue" />
              <span>About OEMeasy.com</span>
            </div>

            {/* Two-line Headline with Highlighted Accent */}
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-slate-950 tracking-tight leading-[1.15] mb-5 sm:mb-6">
              Precision Industrial OEM Spares,{' '}
              <span className="inline-block bg-blue-100/80 text-ebayBlue px-2.5 py-0.5 rounded-lg mt-1">
                Delivered Worldwide
              </span>
            </h2>

            {/* Lead Paragraph with Left Vertical Accent */}
            <p className="border-l-[3px] border-ebayBlue pl-4 text-sm sm:text-base font-semibold text-slate-900 leading-relaxed mb-5">
              OEMeasy.com is a trusted B2B industrial marketplace connecting
              manufacturing plants, panel builders, and automation integrators
              with verified switchgear, PLCs, servo drives, and precision test
              equipment worldwide.
            </p>

            {/* Supporting Body Copy */}
            <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
              <p>
                Industrial automation and power distribution hardware operate
                under demanding electrical loads, continuous thermal cycling,
                and strict uptime tolerances. A counterfeit component or
                uncalibrated sensor does not simply fail early—it triggers
                unplanned line shutdowns, costly scrap, and safety hazards. That
                is why we treat serial verification, diagnostic bench testing,
                and traceable calibration documentation as the foundation of every
                order, not an afterthought.
              </p>

              <p>
                Whether your maintenance team needs a single factory-sealed
                SIMATIC PLC for an emergency plant-down repair or a bulk lot of
                drives and circuit breakers for a planned overhaul, our escrow
                protection and global fulfillment hubs in Chicago, Munich,
                Tokyo, and Pune/Mumbai ensure the exact verified MPN reaches your
                site on time.
              </p>
            </div>

            {/* Trust Micro-Chips + Link to Full About Page */}
            <div className="mt-7 pt-6 border-t border-gray-200/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-700">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Anti-Counterfeit Screened
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-ebayBlue" />
                  30-Day Escrow Guarantee
                </span>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ebayBlue hover:text-ebayBlueHover hover:underline transition group"
              >
                <span>Our 4-Step Verification Process</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* ==================== RIGHT COLUMN: FRAMED VISUAL & FLOATING BADGES ==================== */}
          <div
            className={`lg:col-span-6 relative transition-all duration-700 delay-150 ease-out ${
              isInView
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-10 scale-[0.97]'
            }`}
          >
            {/* Outer Soft Glow Backdrop */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100/60 via-slate-100/40 to-indigo-100/50 rounded-[2rem] blur-2xl -z-10 pointer-events-none" />

            <div className="relative mx-auto max-w-2xl">
              {/* Top-Right Floating Pill Badge */}
              <div className="absolute -top-3 right-2 sm:right-6 z-20 inline-flex items-center gap-1.5 sm:gap-2 bg-slate-950 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow-lg border border-slate-800 animate-float-slow">
                <Globe2 className="w-3.5 h-3.5 text-blue-400" />
                <span>Delivered Worldwide</span>
              </div>

              {/* Rounded Image Card Frame */}
              <div className="bg-white p-2 sm:p-3 rounded-3xl shadow-2xl border border-gray-200/80 group">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src="/images/about-industrial.jpg"
                    alt="Engineer testing industrial DIN-rail PLC modules and servo drives with a digital multimeter in the OEMeasy verification lab"
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                  {/* Subtle Dark Edge Vignette for Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Bottom-Left Overlapping Highlight Card */}
              <div className="sm:absolute sm:bottom-3 sm:left-3 lg:-bottom-5 lg:-left-5 mt-4 sm:mt-0 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-xl border border-gray-200/90 flex items-center gap-3 sm:gap-3.5 w-full sm:max-w-xs hover:-translate-y-1 transition-transform duration-300">
                <div className="w-11 h-11 rounded-xl bg-ebayBlue text-white flex items-center justify-center shrink-0 shadow-md">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-950 leading-tight">
                    Precision &amp; Verification
                  </h4>
                  <p className="text-[11px] text-gray-600 mt-0.5 leading-snug">
                    Serial integrity, bench load testing &amp; NIST documentation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
