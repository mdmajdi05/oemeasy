'use client';

import React from 'react';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { RfqHeader } from '@/features/rfq/components/rfq-header';
import { RfqBomBuilder } from '@/features/rfq/components/rfq-bom-builder';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

export default function RfqPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/40 text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* Dark Architectural Header */}
      <RfqHeader />

      {/* Main BOM Builder & Live SLA Sidebar */}
      <main className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1">
        <RfqBomBuilder />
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
