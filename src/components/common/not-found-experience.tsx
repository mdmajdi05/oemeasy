'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Cpu,
  FolderTree,
  Gauge,
  Headphones,
  MessageCircle,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { ProductCard } from '@/features/products/components/product-card';
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';
import { OEM_BRANDS } from '@/data/brands-content';
import { CATEGORY_DIVISIONS, CategoryDivision } from '@/data/categories-content';
import { CONTACT_DETAILS } from '@/data/contact-content';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import { productHref } from '@/lib/product-routes';
import { useInView } from '@/lib/use-in-view';
import { useFilterStore } from '@/store';

const DIVISION_ICONS: Record<CategoryDivision['iconName'], React.ElementType> = {
  zap: Zap,
  cpu: Cpu,
  gauge: Gauge,
};

const FEATURED_404_IDS = [101, 201, 202, 301];

export function NotFoundExperience() {
  const router = useRouter();
  const { setSearchQuery } = useFilterStore();
  const [mpnQuery, setMpnQuery] = useState('');

  const { ref: catRef, isInView: catVisible } = useInView<HTMLElement>({
    threshold: 0.08,
  });
  const { ref: brandsRef, isInView: brandsVisible } = useInView<HTMLElement>({
    threshold: 0.08,
  });
  const { ref: productsRef, isInView: productsVisible } = useInView<HTMLElement>({
    threshold: 0.08,
  });

  const featuredProducts = FEATURED_404_IDS.map((id) =>
    INITIAL_PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const relatedProducts =
    featuredProducts.length > 0 ? featuredProducts : INITIAL_PRODUCTS.slice(0, 4);

  const whatsappUrl = `${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(
    'Hello OEMeasy.com Team, I could not find a part or page on the website and need help sourcing an industrial OEM spare.'
  )}`;

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = mpnQuery.trim();
    if (!cleaned) {
      router.push('/products');
      return;
    }

    const exactMpnMatch = INITIAL_PRODUCTS.find(
      (item) => item.mpn.toLowerCase() === cleaned.toLowerCase()
    );
    if (exactMpnMatch) {
      router.push(productHref(exactMpnMatch));
      return;
    }

    setSearchQuery(cleaned);
    router.push(`/products?q=${encodeURIComponent(cleaned)}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      <main className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-14">
        {/* ==================== ANIMATED 404 DIAGNOSTIC HERO ==================== */}
        <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-10 sm:py-14 lg:py-16 px-6 sm:px-10 lg:px-14 shadow-2xl border border-blue-900/40 animate-modal-pop">
          {/* Architectural Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Pulsing Ambient Glows */}
          <div
            aria-hidden="true"
            className="absolute -top-28 -left-24 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl pointer-events-none animate-pulse"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 -right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none animate-pulse"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content + Live MPN Lookup */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold tracking-wider uppercase text-blue-200 shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                </span>
                <span>MPN Route Diagnostic • Error 404</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                We Couldn&apos;t Locate That{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  Page or Part Link
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                The URL may have moved or contains a typo. Search directly by
                Manufacturer Part Number (MPN) below, explore our verified divisions
                and OEM brands, or contact our sourcing desk for urgent help.
              </p>

              {/* Interactive Instant MPN Search */}
              <form
                onSubmit={handleQuickSearch}
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 shadow-lg focus-within:border-blue-400 transition-colors"
              >
                <div className="relative flex-1 flex items-center">
                  <Search className="w-4 h-4 text-blue-200 absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={mpnQuery}
                    onChange={(e) => setMpnQuery(e.target.value)}
                    placeholder="Try MPN or keyword (e.g. 6ES7214-1AG40-0XB0, Fluke 87V)..."
                    aria-label="Search part number or keyword"
                    className="w-full bg-transparent pl-10 pr-3 py-2.5 text-xs sm:text-sm text-white placeholder-slate-300 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition-all hover:scale-[1.02] active:scale-95 cursor-pointer shadow-md whitespace-nowrap"
                >
                  Find Part
                </button>
              </form>

              {/* Action Pills */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5 active:scale-95 shadow-md"
                >
                  <span>Browse All Hardware</span>
                  <ArrowRight className="w-4 h-4 text-ebayBlue" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5 active:scale-95 backdrop-blur-sm"
                >
                  <Headphones className="w-4 h-4 text-blue-300" />
                  <span>Contact Sourcing Desk</span>
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5 active:scale-95 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Parts Desk</span>
                </a>

                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-200 hover:text-white px-2 py-2 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back Home</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Floating Motion Diagnostic Radar Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm">
                {/* Floating Top-Left Pill */}
                <div className="hidden sm:inline-flex items-center gap-2 bg-slate-900/90 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2 shadow-xl absolute -top-4 -left-4 z-20 animate-float-reverse">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-[11px] font-bold text-white">
                    100% Serial-Verified Stock
                  </span>
                </div>

                {/* Main Glowing Scanner Card */}
                <div className="relative rounded-3xl bg-white/[0.06] border border-white/15 backdrop-blur-xl p-8 flex flex-col items-center justify-center overflow-hidden shadow-2xl animate-float-slow">
                  {/* Rotating Orbital Ring */}
                  <div
                    aria-hidden="true"
                    className="w-52 h-52 rounded-full border border-dashed border-blue-400/35 flex items-center justify-center animate-radar-spin"
                  >
                    <div className="w-36 h-36 rounded-full border border-cyan-300/30" />
                  </div>

                  {/* Center Glowing 404 Readout */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    {/* Laser Scan Sweep */}
                    <div
                      aria-hidden="true"
                      className="w-44 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.85)] animate-scan-sweep"
                    />
                    <span className="text-7xl sm:text-8xl font-black tracking-tighter bg-gradient-to-b from-white via-blue-100 to-blue-400 bg-clip-text text-transparent leading-none select-none">
                      404
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-200 bg-slate-950/60 border border-cyan-400/30 px-3 py-1 rounded-full">
                      <Sparkles className="w-3 h-3 text-cyan-300" />
                      <span>SKU Route Unmatched</span>
                    </span>
                  </div>
                </div>

                {/* Floating Bottom-Right Pill */}
                <div className="hidden sm:inline-flex items-center gap-2 bg-slate-900/90 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2 shadow-xl absolute -bottom-4 -right-3 z-20 animate-float-reverse">
                  <Truck className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="text-[11px] font-bold text-white">
                    24h Express Dispatch Hubs
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== HARDWARE CATEGORIES (STAGGERED MOTION) ==================== */}
        <section ref={catRef}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-ebayBlue flex items-center justify-center border border-blue-100">
                <FolderTree className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                  Browse Hardware Categories
                </h2>
                <p className="text-xs text-gray-500">
                  Jump directly into our verified industrial equipment divisions.
                </p>
              </div>
            </div>
            <Link
              href="/category"
              className="text-xs sm:text-sm font-bold text-ebayBlue hover:underline inline-flex items-center gap-1"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CATEGORY_DIVISIONS.map((division, idx) => {
              const Icon = DIVISION_ICONS[division.iconName];
              return (
                <Link
                  key={division.slug}
                  href={`/category/${division.slug}`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className={`group relative overflow-hidden bg-white rounded-2xl border border-gray-200 hover:border-ebayBlue p-6 shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between ${
                    catVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  }`}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-ebayBlue via-cyan-500 to-emerald-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-ebayBlue flex items-center justify-center group-hover:bg-ebayBlue group-hover:text-white group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                        {division.accentBadge}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-gray-900 group-hover:text-ebayBlue transition-colors">
                      {division.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed line-clamp-2">
                      {division.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-ebayBlue">
                    <span>Explore {division.name}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ==================== OEM BRANDS WE SUPPORT (MOTION GRID) ==================== */}
        <section
          ref={brandsRef}
          className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-2xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-ebayBlue flex items-center justify-center border border-blue-100">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                  OEM Brands We Support
                </h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  Select a manufacturer below to browse verified spares and popular MPNs.
                </p>
              </div>
            </div>
            <Link
              href="/brands"
              className="text-xs sm:text-sm font-bold text-ebayBlue hover:underline inline-flex items-center gap-1"
            >
              <span>All {OEM_BRANDS.length} Brands</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {OEM_BRANDS.map((brand, idx) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                style={{ transitionDelay: `${(idx % 7) * 50}ms` }}
                className={`bg-white hover:bg-blue-50/60 border border-gray-200 hover:border-ebayBlue rounded-2xl p-3.5 transition-all duration-300 group text-center shadow-2xs hover:shadow-md hover:-translate-y-1 ${
                  brandsVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-200">
                  {brand.flag}
                </div>
                <div className="text-xs font-extrabold text-gray-900 group-hover:text-ebayBlue truncate transition-colors">
                  {brand.name}
                </div>
                <div className="text-[10px] text-gray-500 truncate mt-0.5">
                  {brand.category}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ==================== POPULAR VERIFIED PRODUCTS (STAGGERED REVEAL) ==================== */}
        <section ref={productsRef}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-ebayBlue flex items-center justify-center border border-blue-100">
                <Package className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                  Popular Verified Industrial Spares
                </h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  In-stock OEM hardware ready for immediate plant dispatch.
                </p>
              </div>
            </div>
            <Link
              href="/html-sitemap"
              className="text-xs sm:text-sm font-bold text-ebayBlue hover:underline inline-flex items-center gap-1"
            >
              <span>Browse Full Site Index</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-700 ${
              productsVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-6'
            }`}
          >
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />
    </div>
  );
}
