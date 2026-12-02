'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ABOUT_METRICS, GLOBAL_HUBS } from '@/data/about-content';
import { useInView } from '@/lib/use-in-view';
import { Building2, Globe2, Warehouse, Clock, CheckCircle2 } from 'lucide-react';

function CountUpMetric({
  value,
  decimals = 0,
  suffix,
  active,
}: {
  value: number;
  decimals?: number;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frameId: number;
    const duration = 1300;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, value]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function WhoWeAreSection() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.12 });
  const [activeHubId, setActiveHubId] = useState(GLOBAL_HUBS[0].id);

  const activeHub =
    GLOBAL_HUBS.find((h) => h.id === activeHubId) || GLOBAL_HUBS[0];

  return (
    <section
      ref={ref}
      id="whoWeAreSection"
      className="w-full py-14 sm:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* ==================== LEFT: STORY & CONNECTED GLOBAL HUB LINE ==================== */}
          <div
            className={`lg:col-span-6 transition-all duration-700 ease-out ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/70 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue mb-4 shadow-2xs">
              <Building2 className="w-3.5 h-3.5 text-ebayBlue" />
              <span>01 • Who We Are</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-[1.15] mb-5">
              Built to Bridge Urgent Plant Spares &amp;{' '}
              <span className="text-ebayBlue">Verified Global Surplus</span>
            </h2>

            <p className="border-l-[3px] border-ebayBlue pl-4 text-sm sm:text-base font-semibold text-slate-900 leading-relaxed mb-4">
              When a factory production line halts due to a faulted VFD drive,
              tripped MCCB, or failed PLC CPU, every hour costs thousands.
            </p>

            <div className="space-y-3.5 text-xs sm:text-sm text-gray-600 leading-relaxed mb-7">
              <p>
                Traditional OEM channels routinely quote 12 to 24 weeks of
                factory lead time, while billions of dollars in factory-sealed
                surplus hardware sit idle in storerooms worldwide.
              </p>
              <p>
                <strong>oemeasy.com</strong> is a specialized industrial B2B/B2C
                marketplace uniting verified automation suppliers, panel shops,
                and metrology labs—delivering genuine, bench-checked parts in
                24–48 hours under strict escrow protection.
              </p>
            </div>

            {/* Interactive Connected 4-Hub Logistics Line */}
            <div className="bg-slate-50/90 rounded-2xl border border-gray-200/90 p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <Warehouse className="w-3.5 h-3.5 text-ebayBlue" />
                  Connected Global Dispatch Network
                </span>
                <span className="text-[11px] font-semibold text-gray-500">
                  Click any hub
                </span>
              </div>

              {/* Hub Nodes Connected by Horizontal Line */}
              <div className="relative flex items-center justify-between gap-2 mb-4 px-1">
                <div
                  aria-hidden="true"
                  className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-blue-200 via-ebayBlue/60 to-blue-200 z-0"
                />

                {GLOBAL_HUBS.map((hub) => {
                  const isActive = hub.id === activeHubId;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => setActiveHubId(hub.id)}
                      onMouseEnter={() => setActiveHubId(hub.id)}
                      className={`relative z-10 flex flex-col items-center gap-1.5 px-2.5 py-1.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-ebayBlue text-white border-ebayBlue shadow-md scale-105'
                          : 'bg-white text-slate-700 border-gray-200 hover:border-ebayBlue/60'
                      }`}
                    >
                      <span className="text-base leading-none">{hub.flag}</span>
                      <span className="text-[11px] font-bold whitespace-nowrap">
                        {hub.city.split(',')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Hub Details Card */}
              <div className="bg-white rounded-xl border border-gray-200/80 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all duration-300">
                <div>
                  <div className="text-xs font-black text-slate-950">
                    {activeHub.flag} {activeHub.city}, {activeHub.country}
                  </div>
                  <p className="text-xs text-gray-600 mt-0.5">
                    {activeHub.focus}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 self-start sm:self-center">
                  <Clock className="w-3 h-3" />
                  {activeHub.dispatchWindow}
                </span>
              </div>
            </div>
          </div>

          {/* ==================== RIGHT: PHOTO + ANIMATED METRICS GRID ==================== */}
          <div
            className={`lg:col-span-6 transition-all duration-700 delay-150 ease-out ${
              isInView
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-10 scale-[0.97]'
            }`}
          >
            <div className="relative max-w-2xl mx-auto">
              {/* Floating Global Badge */}
              <div className="absolute -top-3.5 right-4 sm:right-6 z-20 inline-flex items-center gap-2 bg-slate-950 text-white px-4 py-2 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-lg border border-slate-800 animate-float-slow">
                <Globe2 className="w-3.5 h-3.5 text-blue-400" />
                <span>4 Global Verification Hubs</span>
              </div>

              {/* Framed Lab Photo */}
              <div className="bg-white p-2.5 sm:p-3 rounded-3xl shadow-2xl border border-gray-200/80 group">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src="/images/about-industrial.jpg"
                    alt="Engineer testing industrial automation hardware inside an oemeasy verification facility"
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5 bg-slate-950/75 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Active Lab Bench Diagnostics
                    </span>
                  </div>
                </div>
              </div>

              {/* Connected Animated Metrics Strip */}
              <div className="relative mt-6">
                {/* Subtle Connecting Line Across Metric Cards */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-1/2 left-6 right-6 -translate-y-1/2 h-[2px] bg-gradient-to-r from-blue-100 via-ebayBlue/40 to-blue-100 z-0"
                />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
                  {ABOUT_METRICS.map((m) => (
                    <div
                      key={m.id}
                      className="bg-white rounded-2xl border border-gray-200/90 hover:border-ebayBlue p-3.5 text-center shadow-xs hover:shadow-md transition-all duration-300"
                    >
                      <div className="text-xl sm:text-2xl font-black text-ebayBlue leading-none mb-1">
                        <CountUpMetric
                          value={m.value}
                          decimals={m.decimals}
                          suffix={m.suffix}
                          active={isInView}
                        />
                      </div>
                      <div className="text-[11px] font-bold text-gray-600 leading-tight">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
