'use client';

import React from 'react';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { AboutHero } from '@/features/about/components/about-hero';
import { WhoWeAreSection } from '@/features/about/components/who-we-are-section';
import { WhatWeStandForSection } from '@/features/about/components/what-we-stand-for-section';
import { WhyChooseUsSection } from '@/features/about/components/why-choose-us-section';

// Modals & Drawers
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* Hero & Quick Jump Navigation */}
      <AboutHero />

      {/* Section 1: Who We Are */}
      <WhoWeAreSection />

      {/* Section 2: What We Stand For */}
      <WhatWeStandForSection />

      {/* Section 3: Why Choose Us */}
      <WhyChooseUsSection />

      {/* Slide-over Drawers & Modals */}
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />

      <Footer />
    </div>
  );
}
