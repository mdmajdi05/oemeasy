'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useFilterStore } from '@/store';
import { X } from 'lucide-react';

export function ActiveFilterChips() {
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
    isDeal,
    setIsDeal,
    searchQuery,
    setSearchQuery,
    resetFilters,
  } = useFilterStore();

  const hasActiveFilters =
    category !== 'All' ||
    buyingFormat !== 'All' ||
    conditions.length > 0 ||
    brands.length > 0 ||
    isDeal ||
    Boolean(searchQuery);

  if (!hasActiveFilters) return null;

  const handleClearCategory = () => {
    setCategory('All');
    if (pathname?.startsWith('/category/') && pathname !== '/category/all') {
      router.push('/category/all', { scroll: false });
    }
  };

  const handleClearAll = () => {
    resetFilters();
    if (pathname?.startsWith('/category/') && pathname !== '/category/all') {
      router.push('/category/all', { scroll: false });
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      {/* Category Chip */}
      {category !== 'All' && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-ebayBlue border border-blue-200">
          <span>Category: {category}</span>
          <button
            onClick={handleClearCategory}
            className="hover:opacity-75 cursor-pointer"
            aria-label="Remove category filter"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* Format Chip */}
      {buyingFormat !== 'All' && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200">
          <span>Format: {buyingFormat}</span>
          <button
            onClick={() => setBuyingFormat('All')}
            className="hover:opacity-75 cursor-pointer"
            aria-label="Remove format filter"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* Daily Deals Chip */}
      {isDeal && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
          <span>🔥 Daily Deals</span>
          <button
            onClick={() => setIsDeal(false)}
            className="hover:opacity-75 cursor-pointer"
            aria-label="Remove daily deals filter"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* Search Query Chip */}
      {searchQuery && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-300">
          <span>Query: &quot;{searchQuery}&quot;</span>
          <button
            onClick={() => setSearchQuery('')}
            className="hover:opacity-75 cursor-pointer"
            aria-label="Remove search query"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* Condition Chips */}
      {conditions.map((cond) => (
        <span
          key={cond}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200"
        >
          <span>{cond}</span>
          <button
            onClick={() => toggleCondition(cond)}
            className="hover:opacity-75 cursor-pointer"
            aria-label={`Remove condition ${cond}`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      ))}

      {/* Brand Chips */}
      {brands.map((brand) => (
        <span
          key={brand}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-800 border border-purple-200"
        >
          <span>Brand: {brand}</span>
          <button
            onClick={() => toggleBrand(brand)}
            className="hover:opacity-75 cursor-pointer"
            aria-label={`Remove brand ${brand}`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      ))}

      {/* Clear All */}
      <button
        onClick={handleClearAll}
        className="text-xs font-semibold text-ebayBlue hover:underline ml-1 cursor-pointer"
      >
        Clear all
      </button>
    </div>
  );
}
