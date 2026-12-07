'use client';

import React, { useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { ProductCard } from '@/features/products/components/product-card';
import { BrandAboutFaq } from '@/features/brands/components/brand-about-faq';
import { buildBrandFaqs, getBrandBySlug, OEM_BRANDS } from '@/data/brands-content';
import { useFilterStore, useProductStore } from '@/store';
import {
  ChevronRight,
  ShieldCheck,
  ArrowRight,
  Headphones,
  Sparkles,
} from 'lucide-react';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

export default function BrandDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug.toLowerCase() : '';
  const brand = getBrandBySlug(slug);

  const { products } = useProductStore();
  const { setBrands, setCategory } = useFilterStore();

  useEffect(() => {
    if (brand) {
      setCategory('All');
      setBrands([brand.name]);
    }
  }, [brand, setBrands, setCategory]);

  if (!brand) {
    return notFound();
  }

  const brandProducts = products.filter(
    (p) => p.brand.toLowerCase() === brand.name.toLowerCase()
  );

  const peerBrands = OEM_BRANDS.filter((b) => b.slug !== brand.slug).slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* ==================== BREADCRUMBS ==================== */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 py-3">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-ebayBlue transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link href="/brands" className="hover:text-ebayBlue transition">
              OEM Brands
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-gray-900 flex items-center gap-1.5">
              <span>{brand.flag}</span>
              <span>{brand.name}</span>
            </span>
          </nav>
        </div>
      </div>

      {/* ==================== BRAND HERO ==================== */}
      <section className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 pt-6 pb-4 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 text-white py-10 sm:py-14 px-6 sm:px-12 shadow-xl border border-blue-900/30">
          <div
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1 text-xs font-bold text-blue-200 mb-3 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                <span>
                  {brand.flag} {brand.country} • {brand.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight flex items-center gap-3">
                <span>{brand.name} Spares &amp; Hardware</span>
              </h1>

              <p className="text-slate-300 text-xs sm:text-sm lg:text-base mt-3 leading-relaxed">
                {brand.description}
              </p>

              {/* Popular Verified MPNs */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Popular MPNs:
                </span>
                {brand.popularParts.map((mpn) => (
                  <span
                    key={mpn}
                    className="font-mono text-xs font-bold bg-white/10 border border-white/20 px-2.5 py-1 rounded-md text-white"
                  >
                    {mpn}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 flex items-center gap-6 shrink-0 shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-black text-white">
                  {brandProducts.length}
                </div>
                <div className="text-[11px] text-slate-300">Active SKUs</div>
              </div>
              <div className="h-10 w-px bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-black text-emerald-400">100%</div>
                <div className="text-[11px] text-slate-300">OEM Verified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BRAND LISTINGS ==================== */}
      <main className="max-w-[1560px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 py-6 flex-1 w-full space-y-10">
        {brandProducts.length > 0 ? (
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                  In-Stock {brand.name} Inventory
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  Showing {brandProducts.length} bench-tested listings ready for dispatch
                </p>
              </div>

              <Link
                href={`/category/${brand.categorySlug}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ebayBlue hover:underline"
              >
                <span>Explore Full Division</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {brandProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ) : (
          <div className="bg-slate-50 rounded-3xl border border-gray-200 p-8 sm:p-12 text-center">
            <ShieldCheck className="w-10 h-10 text-ebayBlue mx-auto mb-3" />
            <h2 className="text-lg sm:text-xl font-black text-gray-900">
              Source {brand.name} Parts via Direct Desk
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2 max-w-lg mx-auto leading-relaxed">
              We source factory-sealed and surplus {brand.name} MPNs ({brand.popularParts.join(', ')}) on demand from our global distributor network with 24h air dispatch.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full transition shadow-sm"
              >
                <Headphones className="w-4 h-4" />
                <span>Request {brand.name} Quote</span>
              </Link>
              <Link
                href={`/category/${brand.categorySlug}`}
                className="inline-flex items-center gap-2 bg-white border border-gray-300 hover:border-ebayBlue text-gray-800 hover:text-ebayBlue font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full transition"
              >
                <span>Browse {brand.category}</span>
              </Link>
            </div>
          </div>
        )}

        {/* Peer OEM Brands Internal Links */}
        <section className="pt-8 border-t border-gray-200">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h3 className="text-base sm:text-lg font-black text-gray-900">
              Explore Other Verified OEM Brands
            </h3>
            <Link
              href="/brands"
              className="text-xs font-bold text-ebayBlue hover:underline"
            >
              All 14 Brands →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {peerBrands.map((peer) => (
              <Link
                key={peer.slug}
                href={`/brands/${peer.slug}`}
                className="bg-slate-50 hover:bg-blue-50/70 border border-gray-200 hover:border-ebayBlue rounded-xl p-3 transition text-center group"
              >
                <div className="text-lg mb-1">{peer.flag}</div>
                <div className="text-xs font-bold text-gray-900 group-hover:text-ebayBlue truncate">
                  {peer.name}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <BrandAboutFaq brand={brand} faqs={buildBrandFaqs(brand)} />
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
