'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { useProductStore, useFilterStore, useUIStore } from '@/store';
import { CategoriesHeader } from '@/features/categories/components/categories-header';
import { FilterSidebar } from '@/features/filters/components/filter-sidebar';
import { BrandUrlSync } from '@/features/filters/components/brand-url-sync';
import { ProductGrid } from '@/features/products/components/product-grid';
import { categoryToSlug } from '@/lib/category-routes';
import { X } from 'lucide-react';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

export function CategoriesDirectory() {
  const router = useRouter();
  const { products } = useProductStore();
  const { category, setCategory, searchQuery, setSearchQuery } =
    useFilterStore();
  const { isMobileFiltersOpen, closeMobileFilters } = useUIStore();

  useEffect(() => {
    setCategory('All');
  }, [setCategory]);

  const selectedDivision = categoryToSlug(category);

  const handleSelectDivision = (divId: string) => {
    if (divId === 'all') {
      setCategory('All');
      return;
    }
    router.push(`/category/${divId}`, { scroll: false });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <BrandUrlSync />
      <ToastContainer />
      <MainHeader />

      {/* Dark Architectural Hero & Live Filter Controls */}
      <CategoriesHeader
        totalSkus={products.length}
        selectedDivision={selectedDivision}
        onSelectDivision={handleSelectDivision}
        searchTerm={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Marketplace Sidebar Filters + Full Product Grid */}
      <main
        id="marketplaceSection"
        className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1"
      >
        <div className="flex flex-col lg:flex-row gap-6">
          <FilterSidebar className="hidden lg:block w-full lg:w-64 xl:w-72 shrink-0" />
          <ProductGrid />
        </div>
      </main>

      {/* Mobile Filters Slide-over */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-black/50 backdrop-blur-xs">
          <div className="relative w-full max-w-xs bg-white h-full overflow-y-auto p-4 flex flex-col shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="font-bold text-gray-900 text-sm">Filters</h3>
              <button
                onClick={closeMobileFilters}
                className="text-gray-500 hover:text-gray-800 p-1 cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar onFilterChange={closeMobileFilters} />
          </div>
          <div className="flex-1" onClick={closeMobileFilters} />
        </div>
      )}

      {/* Modals & Slide-over Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />

      <Footer />
    </div>
  );
}
