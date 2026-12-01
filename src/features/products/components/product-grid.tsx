'use client';

import React, { useMemo } from 'react';
import { useFilterStore, useProductStore, useUIStore } from '@/store';
import { ProductCard } from './product-card';
import { ActiveFilterChips } from '@/features/filters/components/active-filter-chips';
import { Filter, Search, RotateCcw } from 'lucide-react';
import { SortOption } from '@/types';

export function ProductGrid() {
  const { products } = useProductStore();
  const {
    category,
    buyingFormat,
    conditions,
    brands,
    isDeal,
    searchQuery,
    sortBy,
    setSortBy,
    resetFilters,
  } = useFilterStore();
  const { toggleMobileFilters } = useUIStore();

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (category !== 'All' && p.category !== category) return false;

        // Buying format filter
        if (buyingFormat !== 'All' && p.buyingFormat !== buyingFormat)
          return false;

        // Daily deals filter
        if (isDeal && !p.isDeal) return false;

        // Conditions filter
        if (conditions.length > 0) {
          const match = conditions.some((c) =>
            p.condition.toLowerCase().includes(c.toLowerCase().split(' - ')[0])
          );
          if (!match) return false;
        }

        // Brands filter
        if (brands.length > 0 && !brands.includes(p.brand)) return false;

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const titleMatch = p.title.toLowerCase().includes(q);
          const mpnMatch = p.mpn.toLowerCase().includes(q);
          const brandMatch = p.brand.toLowerCase().includes(q);
          const specsMatch = Object.entries(p.specs).some(
            ([k, v]) =>
              k.toLowerCase().includes(q) || v.toLowerCase().includes(q)
          );
          if (!titleMatch && !mpnMatch && !brandMatch && !specsMatch)
            return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'ending-soon') {
          return (b.bids || 0) - (a.bids || 0);
        }
        return 0; // featured/default
      });
  }, [
    products,
    category,
    buyingFormat,
    isDeal,
    conditions,
    brands,
    searchQuery,
    sortBy,
  ]);

  const activeFilterCount =
    (category !== 'All' ? 1 : 0) +
    (buyingFormat !== 'All' ? 1 : 0) +
    (isDeal ? 1 : 0) +
    conditions.length +
    brands.length +
    (searchQuery ? 1 : 0);

  const headingText = isDeal
    ? 'Daily Industrial Deals'
    : category === 'All'
      ? 'All Industrial Listings'
      : category;

  return (
    <div className="flex-1 min-w-0">
      {/* Mobile Filter & Sort Bar */}
      <div className="lg:hidden flex items-center justify-between gap-2 bg-surface p-3 rounded-xl border border-gray-200 mb-4">
        <button
          onClick={toggleMobileFilters}
          className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-800 bg-white border border-gray-300 px-3.5 py-2 rounded-lg shadow-2xs cursor-pointer"
        >
          <Filter className="w-4 h-4 text-ebayBlue" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="bg-ebayBlue text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="flex items-center gap-2">
          <label
            htmlFor="mobileSortSelect"
            className="text-xs text-gray-500 font-medium"
          >
            Sort:
          </label>
          <select
            id="mobileSortSelect"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="text-xs font-semibold bg-white border border-gray-300 rounded-lg px-2.5 py-2 focus:outline-none focus:border-ebayBlue cursor-pointer"
          >
            <option value="featured">Best Match</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="ending-soon">Ending Soonest</option>
          </select>
        </div>
      </div>

      {/* Results Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200 mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">{headingText}</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Showing {filteredProducts.length} of {products.length} verified OEM
            listings
          </p>
        </div>

        {/* Desktop Sort Control */}
        <div className="hidden lg:flex items-center gap-2">
          <label
            htmlFor="desktopSortSelect"
            className="text-xs font-medium text-gray-600"
          >
            Sort by:
          </label>
          <select
            id="desktopSortSelect"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="text-sm font-medium bg-surface border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:border-ebayBlue cursor-pointer"
          >
            <option value="featured">Best Match</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="ending-soon">Ending Soonest</option>
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      <ActiveFilterChips />

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 px-4 bg-surface rounded-2xl border border-dashed border-gray-300">
          <div className="w-14 h-14 mx-auto bg-white rounded-full flex items-center justify-center shadow-xs border border-gray-200 mb-3">
            <Search className="w-7 h-7 text-gray-400" />
          </div>
          <h3 className="text-base font-bold text-gray-900">
            No matching industrial parts found
          </h3>
          <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
            Try searching with a different Manufacturer Part Number (MPN), brand
            name, or reset your active filters.
          </p>
          <button
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-2 bg-ebayBlue hover:bg-ebayBlueHover text-white font-semibold text-sm px-5 py-2.5 rounded-full transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
