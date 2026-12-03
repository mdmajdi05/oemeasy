'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { useProductStore, useFilterStore } from '@/store';
import {
  ChevronRight,
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Layers,
  Award,
} from 'lucide-react';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

interface BrandInfo {
  name: string;
  category: string;
  categorySlug: string;
  country: string;
  flag: string;
  badge: string;
  description: string;
  popularParts: string[];
}

const BRANDS_DIRECTORY: BrandInfo[] = [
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
    category: 'Industrial SMPS',
    categorySlug: 'electrical-equipment',
    country: 'Taiwan',
    flag: '🇹🇼',
    badge: 'Power Conversion',
    description: 'NDR-240-24 Ultra-Slim DIN Rail Power Supplies, SDR High Efficiency Units, and Enclosed Switchers.',
    popularParts: ['NDR-240-24', 'SDR-480-24', 'LRS-350-24'],
  },
];

export default function BrandsPage() {
  const { products } = useProductStore();
  const { setSearchQuery } = useFilterStore();
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  // Count active listings per brand
  const brandProductCount = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => {
      map[p.brand] = (map[p.brand] || 0) + 1;
    });
    return map;
  }, [products]);

  // Filtered brands
  const filteredBrands = useMemo(() => {
    return BRANDS_DIRECTORY.filter((brand) => {
      // Category tab
      if (selectedFilter !== 'All') {
        if (selectedFilter === 'Electrical' && !brand.category.includes('Electrical')) return false;
        if (selectedFilter === 'Automation' && !brand.category.includes('Automation') && !brand.category.includes('Motion')) return false;
        if (selectedFilter === 'Test' && !brand.category.includes('Test') && !brand.category.includes('Thermal')) return false;
      }
      // Text search
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const nameMatch = brand.name.toLowerCase().includes(q);
        const descMatch = brand.description.toLowerCase().includes(q);
        const partMatch = brand.popularParts.some((part) => part.toLowerCase().includes(q));
        if (!nameMatch && !descMatch && !partMatch) return false;
      }
      return true;
    });
  }, [search, selectedFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* ==================== BREADCRUMBS ==================== */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-ebayBlue transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-gray-900">OEM Brands Directory</span>
          </nav>
        </div>
      </div>

      {/* ==================== BRANDS HERO ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white py-12 sm:py-16 px-6 sm:px-12 shadow-2xl border border-blue-900/40">
          <div
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 text-xs font-bold text-blue-200 mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              <span>AUTHENTIC INDUSTRIAL MANUFACTURERS</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Verified Industrial <span className="text-blue-400">OEM Brands</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
              Source genuine, factory-tested inventory from the world’s leading manufacturers: Siemens, Allen-Bradley, Fluke, Schneider Electric, ABB, Omron, Keysight, and more. Backed by guaranteed OEM specifications and serial verification.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== FILTER & SEARCH BAR ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 w-full">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-4 rounded-2xl border border-gray-200">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar">
            {['All', 'Electrical', 'Automation', 'Test'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedFilter(tab)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap cursor-pointer ${
                  selectedFilter === tab
                    ? 'bg-ebayBlue text-white shadow-sm'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {tab === 'All' ? 'All Manufacturers' : `${tab} Brands`}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter brand or MPN..."
              className="w-full bg-white border border-gray-300 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-ebayBlue focus:ring-1 focus:ring-ebayBlue"
            />
          </div>
        </div>
      </section>

      {/* ==================== BRANDS GRID ==================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBrands.map((brand) => {
            const activeListings = brandProductCount[brand.name] || 0;
            return (
              <div
                key={brand.name}
                className="flex flex-col justify-between bg-white rounded-3xl border border-gray-200 shadow-sm hover:border-ebayBlue hover:shadow-xl transition-all duration-300 p-6 group"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl select-none" title={brand.country}>
                      {brand.flag}
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-gray-700 border border-gray-200">
                      {brand.badge}
                    </span>
                  </div>

                  {/* Brand Title */}
                  <Link
                    href={`/category/${brand.categorySlug}?brand=${encodeURIComponent(brand.name)}`}
                    className="inline-block"
                  >
                    <h3 className="text-xl font-black text-gray-900 group-hover:text-ebayBlue transition tracking-tight">
                      {brand.name}
                    </h3>
                  </Link>

                  <span className="inline-block text-xs font-semibold text-gray-500 mb-2">
                    {brand.category} • {brand.country}
                  </span>

                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {brand.description}
                  </p>

                  {/* Popular Part Numbers */}
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1.5">
                      Verified MPNs
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {brand.popularParts.map((part) => (
                        <span
                          key={part}
                          className="font-mono text-[10px] font-bold bg-slate-50 text-gray-700 border border-gray-200 px-2 py-0.5 rounded-md"
                        >
                          {part}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Bar: Available Lots & CTA */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400">
                      In-Stock Inventory
                    </span>
                    <span className="text-sm font-black text-emerald-700 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{activeListings > 0 ? `${activeListings} Active Lots` : 'In Stock'}</span>
                    </span>
                  </div>

                  <Link
                    href={`/category/${brand.categorySlug}?brand=${encodeURIComponent(brand.name)}`}
                    className="inline-flex items-center gap-1.5 bg-gray-100 group-hover:bg-ebayBlue group-hover:text-white text-gray-800 font-bold text-xs px-4 py-2 rounded-full transition shadow-xs cursor-pointer"
                  >
                    <span>Browse Parts</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {filteredBrands.length === 0 && (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-gray-200 mt-4">
            <Cpu className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h4 className="text-base font-bold text-gray-800">No Manufacturers Found</h4>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              No matching brands for &ldquo;{search}&rdquo;. Try searching for Siemens, Fluke, Allen-Bradley, or reset the filter.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedFilter('All');
              }}
              className="mt-4 px-4 py-2 bg-ebayBlue text-white text-xs font-bold rounded-full shadow-xs cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        )}
      </main>

      {/* Modals & Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />

      <Footer />
    </div>
  );
}
