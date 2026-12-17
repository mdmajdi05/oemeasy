'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useFilterStore, useProductStore, useUIStore } from '@/store';
import {
  buildCustomSearchQuoteEmailUrl,
  buildCustomSearchWhatsAppUrl,
} from '@/lib/contact-data';
import { ProductCard } from './product-card';
import { ActiveFilterChips } from '@/features/filters/components/active-filter-chips';
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Filter,
  Loader2,
  Mail,
  MessageCircle,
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
  const pathname = usePathname();
  const cardThumbnailSrc = pathname?.startsWith('/category')
    ? '/images/products/oemeasys.webp'
    : '/images/products/oemeasy.webp';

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
              <ProductCard
                key={product.id}
                product={product}
                thumbnailSrc={cardThumbnailSrc}
              />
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
      ) : searchQuery.trim() ? (
        /* On-Demand Sourcing Card when user searches a custom part/reference */
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            <article className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col">
              <div className="w-full h-48 sm:h-52 bg-[#e8e6e3] border-b border-gray-100 overflow-hidden">
                <Image
                  src={cardThumbnailSrc}
                  alt={`${searchQuery.trim()} — OEMeasy Sourcing Desk`}
                  width={520}
                  height={420}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <span className="inline-flex w-fit items-center text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80 mb-2.5">
                  OEMEASY SOURCING DESK
                </span>

                <h3 className="text-lg font-extrabold text-gray-900 break-words leading-snug">
                  {searchQuery.trim()}
                </h3>

                <p className="font-mono text-xs text-gray-500 mt-1 break-all">
                  P/N: {searchQuery.trim()} • Sourced on request
                </p>

                <p className="text-xs text-gray-600 mt-2.5 leading-relaxed">
                  Our sourcing team will confirm availability, condition,
                  traceability documentation, and lead time for this reference.
                </p>

                <div className="mt-3 pt-3 border-t border-gray-100">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Quote Ready</span>
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <a
                    href={buildCustomSearchQuoteEmailUrl(searchQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2.5 px-3 rounded-xl transition cursor-pointer whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>Request a Quote</span>
                  </a>
                  <a
                    href={buildCustomSearchWhatsAppUrl(searchQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs py-2.5 px-3 rounded-xl transition cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ebayBlue hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear search &amp; reset filters</span>
          </button>
        </div>
      ) : (
        /* Empty State when filter combination has no search query */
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
