'use client';

import React from 'react';
import Link from 'next/link';
import { useProductStore } from '@/store';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export interface BrandItem {
  name: string;
  category: string;
  categorySlug: string;
  country: string;
  flag: string;
  badge: string;
  description: string;
  popularParts: string[];
}

export const FEATURED_BRANDS: BrandItem[] = [
  {
    name: 'Siemens',
    category: 'Automation & Electrical',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Germany',
    flag: '🇩🇪',
    badge: 'Tier-1 Global OEM',
    description: 'SIMATIC S7-1200 / S7-1500 PLCs, Sentron 5SY MCBs, Sirius Contactors, and Sinamics Inverters.',
    popularParts: ['6ES7214-1AG40-0XB0', '5SY4116-7', '3RT2026-1BB40'],
  },
  {
    name: 'Allen-Bradley',
    category: 'Industrial Automation',
    categorySlug: 'industrial-automation-motion-control',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'Rockwell Automation',
    description: 'PowerFlex 525 & 755 AC Drives, CompactLogix PLCs, Guardmaster Safety Relays, and PanelView HMIs.',
    popularParts: ['25B-D6P0N104', '1769-L33ER', '440R-D22R2'],
  },
  {
    name: 'Fluke',
    category: 'Test & Measurement',
    categorySlug: 'test-and-measurement',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'Precision Lab Standard',
    description: 'Fluke 87V True-RMS Multimeters, 754 Documenting Calibrators, 1587 Insulation Testers, and Current Clamps.',
    popularParts: ['FLUKE-87-5', 'FLUKE-754', 'FLUKE-179'],
  },
  {
    name: 'Schneider Electric',
    category: 'Electrical Supplies',
    categorySlug: 'electrical-equipment',
    country: 'France',
    flag: '🇫🇷',
    badge: 'Power Distribution Leader',
    description: 'Acti9 iC60N MCBs, TeSys D Contactors, Compact NSX MCCBs, and Altivar VFD Motor Drives.',
    popularParts: ['A9F74332', 'LC1D32M7', 'LV430630'],
  },
  {
    name: 'ABB',
    category: 'Electrical & Automation',
    categorySlug: 'electrical-equipment',
    country: 'Switzerland',
    flag: '🇨🇭',
    badge: 'Industrial Contactors',
    description: 'AF Series 3-Pole Contactors, Tmax XT Molded Case Breakers, ACS580 Drives, and Relays.',
    popularParts: ['1SBL297001R1300', '1SDA066805R1', 'ACS580-01'],
  },
  {
    name: 'Omron',
    category: 'Sensors & Automation',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Japan',
    flag: '🇯🇵',
    badge: 'Sensing Technology',
    description: 'E2E Shielded Inductive Proximity Sensors, MY Series Power Relays, CP1E Micro PLCs, and Safety Curtains.',
    popularParts: ['E2E-X5ME1-2M', 'MY4N-D2', 'CP1E-N30DR-A'],
  },
  {
    name: 'Keysight',
    category: 'Test & Measurement',
    categorySlug: 'test-and-measurement',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'NIST Calibrated',
    description: 'InfiniiVision DSOX1204G 4-Channel Oscilloscopes, Trueform Waveform Generators, and Bench Multimeters.',
    popularParts: ['DSOX1204G', '33622A', '34461A'],
  },
  {
    name: 'Mitsubishi',
    category: 'Motion & Servos',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Japan',
    flag: '🇯🇵',
    badge: 'High Precision Motion',
    description: 'MELSERVO-J4 AC Servo Motors, FR-A800 Inverters, and MELSEC iQ-R / iQ-F Series Programmable Controllers.',
    popularParts: ['HG-KR43B', 'MR-J4-40B', 'FX5U-32MT/ES'],
  },
  {
    name: 'Delta',
    category: 'Micro PLCs & Drives',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Taiwan',
    flag: '🇹🇼',
    badge: 'Factory Automation',
    description: 'DVP-28SV2 Micro PLCs, VFD-E Micro Drives, ASDA-B2 Servo Systems, and DOP Series Human Machine Interfaces.',
    popularParts: ['DVP28SV11T2', 'VFD007E43A', 'ASD-B2-0421-B'],
  },
  {
    name: 'Yaskawa',
    category: 'Heavy-Duty Drives',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Japan',
    flag: '🇯🇵',
    badge: 'Variable Frequency Drives',
    description: 'GA700 Industrial High-Torque AC Drives, Sigma-7 Servos, and V1000 Compact Inverters.',
    popularParts: ['GA70U4009ABA', 'SGD7S-2R8A00A', 'CIMR-VU4A0011FAA'],
  },
  {
    name: 'FLIR',
    category: 'Thermal Imaging',
    categorySlug: 'test-and-measurement',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'Infrared Diagnostics',
    description: 'E6-XT / E8-XT Handheld Thermal Cameras w/ MSX Enhancement, and TG-Series Spot Thermal Imaging Thermometers.',
    popularParts: ['63907-0804', '63908-0905', 'TG165-X'],
  },
  {
    name: 'Eaton',
    category: 'Circuit Protection',
    categorySlug: 'electrical-equipment',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'Molded Case Breakers',
    description: 'NZMB2 Series Molded Case Circuit Breakers, XT IEC Power Contactors, and Bussmann High-Speed Fuses.',
    popularParts: ['259088', 'XTC-032C', '170M3819'],
  },
  {
    name: 'Phoenix Contact',
    category: 'DIN-Rail Power & I/O',
    categorySlug: 'electrical-equipment',
    country: 'Germany',
    flag: '🇩🇪',
    badge: 'DIN-Rail Power Supplies',
    description: 'QUINT POWER 24V DC Selective Fuse Breaking SMPS, Surge Arresters, and Terminal Block Accessories.',
    popularParts: ['2904601', '2800840', '3044102'],
  },
  {
    name: 'Mean Well',
    category: 'Power Supplies',
    categorySlug: 'electrical-equipment',
    country: 'Taiwan',
    flag: '🇹🇼',
    badge: 'Industrial Switching Power',
    description: 'HDR-60 & SDR-240 Ultra-Slim DIN-Rail Industrial Power Supplies and LRS Enclosed SMPS.',
    popularParts: ['HDR-60-24', 'SDR-240-24', 'LRS-350-24'],
  },
];

export function BrandsShowcase() {
  const { products } = useProductStore();

  // Calculate live inventory count per brand from mock products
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

  // Duplicate the brand list for seamless infinite marquee loop
  const marqueeList = [...FEATURED_BRANDS, ...FEATURED_BRANDS];

  return (
    <section className="w-full py-10 sm:py-14 bg-white border-t border-b border-gray-100 overflow-hidden">
      {/* ================= INLINE ANIMATION STYLES ================= */}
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

      {/* ================= HEADER SECTION (HEADING & SUBHEADING CENTERED) ================= */}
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

      {/* ================= INFINITE MOTION TRACK ================= */}
      <div className="relative w-full group">
        {/* Left Edge Gradient Fade Mask */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-6 sm:w-20 lg:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />

        {/* Right Edge Gradient Fade Mask */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 sm:w-20 lg:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

        {/* Continuous Animated Track */}
        <div className="brand-track py-2 px-3 sm:px-4 gap-3.5 sm:gap-5">
          {marqueeList.map((brand, idx) => {
            const count = brandCountMap[brand.name] || 0;
            return (
              <div
                key={`${brand.name}-${idx}`}
                className="w-[272px] sm:w-[340px] shrink-0 bg-white rounded-2xl border border-gray-200/90 hover:border-ebayBlue p-4 sm:p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group/card relative overflow-hidden text-left"
              >
                {/* Top Subtle Hover Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-ebayBlue to-blue-500 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Card Header: Flag & Tier Badge */}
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

                  {/* Brand Title */}
                  <h3 className="text-lg sm:text-xl font-black text-gray-900 group-hover/card:text-ebayBlue transition-colors tracking-tight">
                    {brand.name}
                  </h3>

                  {/* Sector Tag */}
                  <span className="inline-block text-xs font-semibold text-blue-600/90 mb-2">
                    {brand.category}
                  </span>

                  {/* Short Description */}
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-3.5">
                    {brand.description}
                  </p>

                  {/* Popular Verified MPNs */}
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

                {/* Card Footer: Stock Status & Action Button */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-xs font-bold text-gray-800">
                      {count > 0 ? `${count} Active SKUs` : '100% Tested'}
                    </span>
                  </div>

                  <Link
                    href={`/category/${brand.categorySlug}?brand=${encodeURIComponent(brand.name)}`}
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

      {/* ================= REDIRECT BUTTON TO BRANDS PAGE ================= */}
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex justify-center">
        <Link
          href="/brands"
          className="inline-flex items-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Explore All 14 OEM Brands</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
