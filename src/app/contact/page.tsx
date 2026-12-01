'use client';

import React, { useState } from 'react';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { INQUIRY_TYPES } from '@/data/contact-content';
import { ContactHeader } from '@/features/contact/components/contact-header';
import { ContactInquiryForm } from '@/features/contact/components/contact-inquiry-form';
import { ContactSidebar } from '@/features/contact/components/contact-sidebar';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

export default function ContactPage() {
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);

  const handleSelectRfq = () => {
    setInquiryType('Bulk BOM / Surplus Lot Quote (RFQ)');
    const formEl = document.getElementById('contactInquiryForm');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/40 text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* Architectural Contact Header */}
      <ContactHeader />

      {/* Main 2-Column Contact Layout */}
      <main className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Send Us Your Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactInquiryForm
              inquiryType={inquiryType}
              onInquiryTypeChange={setInquiryType}
            />
          </div>

          {/* Right: Direct Contact, Offices, Why Choose, RFQ & FAQ */}
          <div className="lg:col-span-5">
            <ContactSidebar onSelectRfq={handleSelectRfq} />
          </div>
        </div>
      </main>

      {/* Interactive Modals & Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />

      <Footer />
    </div>
  );
}
