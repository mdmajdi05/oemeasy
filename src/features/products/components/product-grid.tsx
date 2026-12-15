'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFilterStore, useProductStore, useUIStore } from '@/store';
import { ProductCard } from './product-card';
import { ActiveFilterChips } from '@/features/filters/components/active-filter-chips';
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Filter,
  Loader2,
  RotateCcw,
  Search,
} from 'lucide-react';
import { Product, SortOption } from '@/types';
import { PaginatedProductsResponse } from '@/types/catalog-api.types';

const PAGE_SIZE = 6;
const MAX_CLIENT_CACHED_PAGES = 30;
const clientPageCache = new Map<string, PaginatedProductsResponse>();

function setClientCacheEntry(key: string, payload: PaginatedProductsResponse) {
  if (clientPageCache.has(key)) {
    clientPageCache.delete(key);
  } else if (clientPageCache.size >= MAX_CLIENT_CACHED_PAGES) {
    const oldest = clientPageCache.keys().next().value;
    if (oldest !== undefined) clientPageCache.delete(oldest);
  }
  clientPageCache.set(key, payload);
}

export function ProductGrid() {
  const { products, setCatalogFacets } = useProductStore();
  const {
    page,
    setPage,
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

  const gridTopRef = useRef<HTMLDivElement | null>(null);
  const [fetchedEntry, setFetchedEntry] = useState<{
    key: string;
    data: PaginatedProductsResponse | null;
    sourceLabel: string;
    failed?: boolean;
  } | null>(null);

  const queryKey = useMemo(() => {
    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('limit', String(PAGE_SIZE));
    params.set('category', category);
    params.set('buyingFormat', buyingFormat);
    if (conditions.length > 0) params.set('conditions', [...conditions].sort().join(','));
    if (brands.length > 0) params.set('brands', [...brands].sort().join(','));
    if (isDeal) params.set('isDeal', 'true');
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    params.set('sortBy', sortBy);
    return params.toString();
  }, [page, category, buyingFormat, conditions, brands, isDeal, searchQuery, sortBy]);

  const cachedHit = clientPageCache.get(queryKey) ?? null;

  useEffect(() => {
    if (cachedHit) {
      setCatalogFacets(cachedHit.facets);
      return;
    }

    const controller = new AbortController();

    fetch(`/api/products?${queryKey}`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as PaginatedProductsResponse;
      })
      .then((payload) => {
        setClientCacheEntry(queryKey, payload);
        setCatalogFacets(payload.facets);
        const label =
          payload.cache.status === 'HIT'
            ? 'API Memory Cache'
            : `Chunk: ${payload.cache.loadedChunks.join(', ') || 'none'}`;
        setFetchedEntry({
          key: queryKey,
          data: payload,
          sourceLabel: label,
        });
      })
      .catch((err) => {
        if ((err as Error).name === 'AbortError') return;
        setFetchedEntry({
          key: queryKey,
          data: null,
          sourceLabel: 'Fallback Store',
          failed: true,
        });
      });

    return () => controller.abort();
  }, [queryKey, cachedHit, setCatalogFacets]);

  const activeData =
    cachedHit ?? (fetchedEntry?.key === queryKey ? fetchedEntry.data : null);
  const isLoading = !cachedHit && !(fetchedEntry?.key === queryKey);
  const sourceLabel = cachedHit
    ? 'Client Memory Cache'
    : fetchedEntry?.key === queryKey
      ? fetchedEntry.sourceLabel
      : 'Fetching page...';

  // Keep live client-side updates (such as placed auction bids) reflected on rendered items
  const liveStoreById = useMemo(() => {
    const map = new Map<number, Product>();
    for (const p of products) map.set(p.id, p);
    return map;
  }, [products]);

  const displayedProducts = useMemo(() => {
    const baseItems = activeData?.items ?? [];
    return baseItems.map((item) => liveStoreById.get(item.id) ?? item);
  }, [activeData, liveStoreById]);

  const pagination = activeData?.pagination;
  const totalItems = pagination?.totalItems ?? 0;
  const totalCatalog = activeData?.facets.totalCatalog ?? products.length;
  const totalPages = pagination?.totalPages ?? 1;
  const currentPage = pagination?.page ?? page;
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * PAGE_SIZE, totalItems);

  const handlePageSelect = (nextPage: number) => {
    setPage(nextPage);
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
    <div ref={gridTopRef} className="flex-1 min-w-0 scroll-mt-24">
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
          <div className="flex flex-wrap items-center gap-2 mt-0.5">
            <p className="text-xs text-gray-500">
              Showing {startItem}–{endItem} of {totalItems} matching ({totalCatalog}{' '}
              total catalog SKUs)
            </p>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/70">
              {isLoading ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Database className="w-3 h-3" />
              )}
              <span>{sourceLabel}</span>
            </span>
          </div>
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
      {isLoading && !activeData ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <div
              key={i}
              className="h-[390px] rounded-2xl border border-gray-200 bg-slate-50 animate-pulse"
            />
          ))}
        </div>
      ) : displayedProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Catalog pagination"
              className="mt-8 pt-5 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3"
            >
              <span className="text-xs font-medium text-gray-500">
                Page <strong className="text-gray-900">{currentPage}</strong> of{' '}
                <strong className="text-gray-900">{totalPages}</strong> (loading{' '}
                {PAGE_SIZE} SKUs per page)
              </span>

              <div className="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handlePageSelect(currentPage - 1)}
                  disabled={currentPage <= 1}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-semibold text-gray-700 hover:border-ebayBlue hover:text-ebayBlue transition disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => handlePageSelect(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-semibold text-gray-700 hover:border-ebayBlue hover:text-ebayBlue transition disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          )}
        </>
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
