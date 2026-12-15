'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useFilterStore, useProductStore } from '@/store';
import { categoryHref } from '@/lib/category-routes';
import { Category, BuyingFormat, Condition } from '@/types';

interface FilterSidebarProps {
  className?: string;
  onFilterChange?: () => void;
}

export function FilterSidebar({ className, onFilterChange }: FilterSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    category,
    setCategory,
    buyingFormat,
    setBuyingFormat,
    conditions,
    toggleCondition,
    brands,
    toggleBrand,
    resetFilters,
  } = useFilterStore();
  const { products, catalogFacets } = useProductStore();

  // Prefer server manifest facets so counts reflect all chunks without loading every chunk in the browser
  const availableBrands = React.useMemo(() => {
    if (catalogFacets?.availableBrands?.length) {
      return catalogFacets.availableBrands;
    }
    const pool = category === 'All'
      ? products
      : products.filter((p) => p.category === category);
    return Array.from(new Set(pool.map((p) => p.brand))).sort();
  }, [catalogFacets, products, category]);

  const conditionOptions: Condition[] = [
    'New - Factory Sealed',
    'New - Open Box',
    'Seller Refurbished',
    'Used',
  ];

  const categories: { label: string; value: Category | 'All' }[] = [
    { label: 'All Categories', value: 'All' },
    { label: 'Electrical Equipment & Supplies', value: 'Electrical Equipment & Supplies' },
    { label: 'Industrial Automation & Motion Control', value: 'Industrial Automation & Motion Control' },
    { label: 'Test & Measurement', value: 'Test & Measurement' },
  ];

  const buyingFormats: { label: string; value: BuyingFormat | 'All' }[] = [
    { label: 'All Listings', value: 'All' },
    { label: 'Buy It Now', value: 'Buy It Now' },
    { label: 'Auction', value: 'Auction' },
    { label: 'Make an Offer', value: 'Make an Offer' },
  ];

  const handleCategorySelect = (selected: Category | 'All') => {
    setCategory(selected);
    onFilterChange?.();

    if (pathname?.startsWith('/products') || pathname?.startsWith('/category')) {
      const targetUrl = categoryHref(selected);
      if (pathname !== targetUrl) {
        router.push(targetUrl, { scroll: false });
      }
    }
  };

  return (
    <aside className={className}>
      <div className="bg-surface border border-gray-200 rounded-2xl p-4 space-y-5 sticky top-36">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3">
          <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">
            Filter Listings
          </h2>
          <button
            onClick={() => {
              resetFilters();
              onFilterChange?.();
              if (pathname?.startsWith('/category/')) {
                router.push('/products', { scroll: false });
              }
            }}
            className="text-xs font-semibold text-ebayBlue hover:underline cursor-pointer"
          >
            Reset all
          </button>
        </div>

        {/* Filter 1: Category */}
        <div>
          <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2.5">
            Category
          </h3>
          <div className="space-y-1.5 text-sm">
            {categories.map((cat) => {
              const count =
                cat.value === 'All'
                  ? catalogFacets?.totalCatalog ?? products.length
                  : catalogFacets?.categoryCounts?.[cat.value] ??
                    products.filter((p) => p.category === cat.value).length;

              return (
                <label
                  key={cat.value}
                  className="flex items-center justify-between cursor-pointer p-1.5 rounded-lg hover:bg-white transition"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="sidebarCategory"
                      value={cat.value}
                      checked={category === cat.value}
                      onChange={() => handleCategorySelect(cat.value)}
                      className="text-ebayBlue focus:ring-ebayBlue cursor-pointer"
                    />
                    <span
                      className={`text-xs sm:text-sm leading-snug ${category === cat.value ? 'font-semibold text-gray-900' : 'text-gray-700'
                        }`}
                    >
                      {cat.label}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono">({count})</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Filter 2: Buying Format */}
        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2.5">
            Buying Format
          </h3>
          <div className="grid grid-cols-2 gap-1.5">
            {buyingFormats.map((fmt) => {
              const isSelected = buyingFormat === fmt.value;
              return (
                <button
                  key={fmt.value}
                  type="button"
                  onClick={() => {
                    setBuyingFormat(fmt.value);
                    onFilterChange?.();
                  }}
                  className={`text-xs font-semibold px-2.5 py-2 rounded-lg border transition cursor-pointer ${isSelected
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                    }`}
                >
                  {fmt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter 3: Condition */}
        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2.5">
            Condition
          </h3>
          <div className="space-y-2 text-sm">
            {conditionOptions.map((cond) => {
              const isChecked = conditions.includes(cond);
              return (
                <label key={cond} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {
                      toggleCondition(cond);
                      onFilterChange?.();
                    }}
                    className="rounded text-ebayBlue focus:ring-ebayBlue cursor-pointer"
                  />
                  <span className="text-gray-700 text-xs sm:text-sm">{cond}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Filter 4: Brand */}
        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2.5">
            OEM Brand
          </h3>
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 text-sm">
            {availableBrands.map((brandName) => {
              const isChecked = brands.includes(brandName);
              return (
                <label key={brandName} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {
                      toggleBrand(brandName);
                      onFilterChange?.();
                    }}
                    className="rounded text-ebayBlue focus:ring-ebayBlue cursor-pointer"
                  />
                  <span className="text-gray-700 text-xs sm:text-sm">{brandName}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
