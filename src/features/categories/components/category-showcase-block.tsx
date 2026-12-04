'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CategoryDivision } from '@/data/categories-content';
import { brandToSlug, getBrandBySlug } from '@/data/brands-content';
import { Product } from '@/types';
import { useCurrencyStore, useFilterStore } from '@/store';
import { ProductIllustration } from '@/components/common/product-illustration';
import { productHref } from '@/lib/product-routes';
import { useInView } from '@/lib/use-in-view';
import { useIsHydrated, formatUsdFallback } from '@/lib/use-is-hydrated';
import {
  Zap,
  Cpu,
  Gauge,
  ArrowRight,
  ChevronRight,
  Eye,
} from 'lucide-react';

const DIVISION_ICONS: Record<CategoryDivision['iconName'], React.ElementType> = {
  zap: Zap,
  cpu: Cpu,
  gauge: Gauge,
};

interface CategoryShowcaseBlockProps {
  division: CategoryDivision;
  products: Product[];
  index: number;
}

export function CategoryShowcaseBlock({
  division,
  products,
  index,
}: CategoryShowcaseBlockProps) {
  const router = useRouter();
  const isHydrated = useIsHydrated();
  const { formatPrice } = useCurrencyStore();
  const { resetFilters, setCategory, setSearchQuery, toggleBrand } =
    useFilterStore();
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.08 });

  const Icon = DIVISION_ICONS[division.iconName];
  const previewProducts = products.slice(0, 3);
  const lowestPrice =
    products.length > 0 ? Math.min(...products.map((p) => p.price)) : null;

  const handleSubcategoryClick = (keyword: string) => {
    resetFilters();
    setCategory(division.categoryKey);
    setSearchQuery(keyword);
    router.push(`/category/${division.slug}`);
  };

  const handleBrandClick = (brand: string) => {
    resetFilters();
    setCategory(division.categoryKey);
    toggleBrand(brand);
    router.push(`/category/${division.slug}`);
  };

  return (
    <section
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
      className={`bg-white rounded-3xl border border-gray-200/90 shadow-xs hover:shadow-lg transition-all duration-500 overflow-hidden ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* ==================== TOP DIVISION HEADER BAR ==================== */}
      <div className="px-6 sm:px-8 py-5 sm:py-6 border-b border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-gradient-to-r from-slate-50/80 via-white to-white">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-ebayBlue flex items-center justify-center shrink-0 shadow-2xs">
            <Icon className="w-6 h-6" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-mono text-[11px] font-extrabold text-ebayBlue uppercase tracking-wider">
                {division.code}
              </span>
              <span className="text-gray-300">•</span>
              <span className="text-xs font-semibold text-gray-500">
                {division.accentBadge}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-tight">
              {division.name}
            </h2>
          </div>
        </div>

        {/* Right Telemetry + Clean Outline-to-Blue CTA */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 shrink-0">
          <div className="flex items-center gap-5 text-xs">
            <div>
              <span className="text-gray-400 font-semibold block">
                Inventory
              </span>
              <span className="font-mono font-extrabold text-slate-900">
                {products.length} Active SKUs
              </span>
            </div>
            {lowestPrice !== null && (
              <div className="pl-5 border-l border-gray-200">
                <span className="text-gray-400 font-semibold block">
                  Starting At
                </span>
                <span className="font-mono font-extrabold text-emerald-700">
                  {isHydrated ? formatPrice(lowestPrice) : formatUsdFallback(lowestPrice)}
                </span>
              </div>
            )}
          </div>

          <Link
            href={`/category/${division.slug}`}
            onClick={() => {
              resetFilters();
              setCategory(division.categoryKey);
            }}
            className="inline-flex items-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-xs sm:text-sm px-5 py-2 rounded-full transition-all duration-200 hover:shadow-md cursor-pointer"
          >
            <span>Explore Division</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* ==================== SPLIT CONTENT: CLEAN NAV LIST + LIVE HARDWARE CARDS ==================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Navigation Index (Clean List — No Pill Clutter) */}
        <div className="lg:col-span-4 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-between bg-white">
          <div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
              {division.description}
            </p>

            <div className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mb-2">
              Hardware Classes
            </div>

            <div className="divide-y divide-gray-100 border-t border-b border-gray-100">
              {division.subcategories.map((sub) => (
                <button
                  key={sub.label}
                  type="button"
                  onClick={() => handleSubcategoryClick(sub.searchKeyword)}
                  className="w-full py-2.5 px-1 flex items-center justify-between text-left text-xs sm:text-sm font-semibold text-slate-800 hover:text-ebayBlue transition-colors group cursor-pointer"
                >
                  <span className="group-hover:translate-x-1 transition-transform duration-150">
                    {sub.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-ebayBlue group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          </div>

          {/* Clean OEM Links Footer */}
          <div className="mt-5 pt-4">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 block mb-2">
              Authorized OEM Brands
            </span>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              {division.topBrands.map((brand, bIdx) => {
                const brandRecord = getBrandBySlug(brandToSlug(brand));
                return (
                  <React.Fragment key={brand}>
                    {brandRecord ? (
                      <Link
                        href={`/brands/${brandRecord.slug}`}
                        className="font-bold text-slate-700 hover:text-ebayBlue hover:underline transition-colors"
                      >
                        {brand}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleBrandClick(brand)}
                        className="font-bold text-slate-700 hover:text-ebayBlue hover:underline transition-colors cursor-pointer"
                      >
                        {brand}
                      </button>
                    )}
                    {bIdx < division.topBrands.length - 1 && (
                      <span className="text-gray-300">/</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Product Cards (Balanced Height & Technical Specs) */}
        <div className="lg:col-span-8 p-6 sm:p-7 bg-slate-50/40 flex flex-col justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 h-full">
            {previewProducts.map((product) => {
              const keySpecs = Object.entries(product.specs).slice(0, 2);

              return (
                <Link
                  key={product.id}
                  href={productHref(product)}
                  className="h-full text-left bg-white rounded-2xl border border-gray-200/80 hover:border-ebayBlue p-4 shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Vector Illustration Area */}
                    <div className="relative rounded-xl overflow-hidden mb-3.5 border border-gray-100">
                      <ProductIllustration
                        type={product.svgType}
                        category={product.category}
                        containerClassName="h-36 p-3"
                        className="w-36 h-24 group-hover:scale-105 transition-transform duration-300"
                      />

                      <span className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs border border-gray-200/80 text-[10px] font-bold text-slate-700 px-2 py-0.5 rounded-md shadow-2xs">
                        {product.brand}
                      </span>
                    </div>

                    {/* MPN & Condition */}
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[10px] font-bold text-ebayBlue bg-blue-50 px-2 py-0.5 rounded truncate">
                        {product.mpn}
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-700 shrink-0">
                        {product.condition.includes('Sealed')
                          ? 'Factory Sealed'
                          : product.condition.includes('Open')
                            ? 'Open Box'
                            : 'Refurbished'}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-ebayBlue transition-colors line-clamp-2 leading-snug mb-3">
                      {product.title}
                    </h3>

                    {/* Key Electrical/Hardware Specs */}
                    <div className="space-y-1 pt-2.5 border-t border-gray-100 mb-4">
                      {keySpecs.map(([k, v]) => (
                        <div
                          key={k}
                          className="flex items-center justify-between text-[11px] gap-2"
                        >
                          <span className="text-gray-400 truncate">{k}</span>
                          <span className="font-mono font-semibold text-slate-700 shrink-0">
                            {v}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & Quick View Footer */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-base font-black text-slate-950 block leading-none">
                        {isHydrated ? formatPrice(product.price) : formatUsdFallback(product.price)}
                      </span>
                      <span className="text-[10px] text-gray-400 font-medium">
                        {product.buyingFormat}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-ebayBlue bg-blue-50/70 group-hover:bg-ebayBlue group-hover:text-white px-2.5 py-1.5 rounded-full transition-colors">
                      <Eye className="w-3 h-3" />
                      <span>Inspect</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
