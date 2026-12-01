'use client';

import React, { useEffect, useState } from 'react';
import { TRUST_STATS, TRUSTED_SECTORS, TrustStatItem } from '@/data/home-content';
import { useInView } from '@/lib/use-in-view';
import { Award, Building2 } from 'lucide-react';

function AnimatedCounter({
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
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frameId: number;
    const duration = 1400;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplayValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [active, value]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

const ACCENT_CLASSES: Record<
  TrustStatItem['accent'],
  { number: string; bar: string; bg: string }
> = {
  blue: {
    number: 'text-ebayBlue',
    bar: 'from-ebayBlue to-blue-400',
    bg: 'bg-blue-50/70 border-blue-200/60',
  },
  indigo: {
    number: 'text-indigo-600',
    bar: 'from-indigo-600 to-blue-500',
    bg: 'bg-indigo-50/70 border-indigo-200/60',
  },
  emerald: {
    number: 'text-emerald-600',
    bar: 'from-emerald-600 to-teal-400',
    bg: 'bg-emerald-50/70 border-emerald-200/60',
  },
  amber: {
    number: 'text-amber-600',
    bar: 'from-amber-500 to-orange-400',
    bg: 'bg-amber-50/70 border-amber-200/60',
  },
};

export function TrustedBySection() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      id="trustedBySection"
      className="w-full py-12 sm:py-16 bg-gradient-to-b from-slate-50/90 to-white border-t border-gray-100 overflow-hidden"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================== CENTERED HEADER ==================== */}
        <div
          className={`max-w-2xl mx-auto text-center flex flex-col items-center mb-10 transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue mb-3 shadow-2xs">
            <Award className="w-3.5 h-3.5 text-ebayBlue" />
            <span>Proven Industrial Scale</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            Trusted By <span className="text-ebayBlue">Industrial Teams</span>{' '}
            Worldwide
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
            Real procurement metrics backed by verified serials, global dispatch
            hubs, and zero-counterfeit quality assurance.
          </p>
        </div>

        {/* ==================== ANIMATED COUNT CARDS ==================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_STATS.map((stat, idx) => {
            const styles = ACCENT_CLASSES[stat.accent];
            return (
              <div
                key={stat.id}
                style={{
                  transitionDelay: isInView ? `${idx * 90}ms` : '0ms',
                }}
                className={`relative bg-white rounded-2xl border border-gray-200/90 hover:border-ebayBlue/60 p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-500 text-center group overflow-hidden ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6'
                }`}
              >
                {/* Top Colored Bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${styles.bar} opacity-80 group-hover:opacity-100 transition-opacity`}
                />

                {/* Animated Metric Number */}
                <div
                  className={`text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-none mb-2 ${styles.number}`}
                >
                  <AnimatedCounter
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    active={isInView}
                  />
                </div>

                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mb-1">
                  {stat.label}
                </h3>

                <p className="text-xs text-gray-500 leading-snug">
                  {stat.sublabel}
                </p>
              </div>
            );
          })}
        </div>

        {/* ==================== TRUSTED SECTORS STRIP ==================== */}
        <div
          className={`mt-8 flex flex-wrap items-center justify-center gap-2.5 transition-all duration-700 delay-300 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 mr-1">
            <Building2 className="w-3.5 h-3.5 text-ebayBlue" />
            <span>Serving:</span>
          </span>
          {TRUSTED_SECTORS.map((sector) => (
            <span
              key={sector}
              className="text-xs font-semibold text-slate-700 bg-white border border-gray-200 rounded-full px-3.5 py-1 shadow-2xs hover:border-ebayBlue/50 hover:text-ebayBlue transition-colors"
            >
              {sector}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
