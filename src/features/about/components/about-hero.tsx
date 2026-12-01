'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowRight, Sparkles } from 'lucide-react';

export function AboutHero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ==================== BREADCRUMBS ==================== */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-ebayBlue transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-gray-900">About Us</span>
          </nav>
        </div>
      </div>

      {/* ==================== HERO BANNER ==================== */}
      <section className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-14 sm:py-20 px-6 sm:px-12 shadow-2xl border border-blue-900/40">
          {/* Subtle Architectural Dot Grid */}
          <div
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Ambient Blue Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 text-xs font-bold text-blue-200 mb-5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>VERIFIED OEM INDUSTRIAL SUPPLY CHAIN</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12]">
              Eliminating Plant Downtime With{' '}
              <span className="text-blue-400">Guaranteed OEM Spares</span>
            </h1>

            <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              oemeasy.com connects manufacturing plants, panel builders, and
              automation engineers directly with bench-tested switchgear,
              PLCs, drives, and NIST-calibrated test instruments worldwide.
            </p>

            {/* Quick Section Jump Pills (Connected Guide) */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('whoWeAreSection')}
                className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-blue-100 transition cursor-pointer"
              >
                01 • Who We Are
              </button>
              <span className="hidden sm:inline-block w-4 h-px bg-blue-400/40" />
              <button
                type="button"
                onClick={() => scrollToSection('whatWeStandForSection')}
                className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-blue-100 transition cursor-pointer"
              >
                02 • What We Stand For
              </button>
              <span className="hidden sm:inline-block w-4 h-px bg-blue-400/40" />
              <button
                type="button"
                onClick={() => scrollToSection('whyChooseUsSection')}
                className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-blue-100 transition cursor-pointer"
              >
                03 • Why Choose Us
              </button>
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/categories"
                className="bg-ebayBlue hover:bg-ebayBlueHover text-white text-sm font-bold px-7 py-3 rounded-full transition-all shadow-lg hover:shadow-blue-500/25 flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Active Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-bold px-7 py-3 rounded-full transition cursor-pointer"
              >
                Contact Sourcing Desk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
