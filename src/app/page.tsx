'use client';

import React from 'react';
import { MainHeader } from '@/components/common/main-header';
import { HeroBanner } from '@/components/common/hero-banner';
import { CategoryCarousel } from '@/features/products/components/category-carousel';
import { AutomationShowcaseCarousel } from '@/features/products/components/automation-showcase-carousel';
import { TestMeasurementShowcase } from '@/features/products/components/test-measurement-showcase';
import { BrandsShowcase } from '@/features/brands/components/brands-showcase';
import { AboutSection } from '@/features/home/components/about-section';
import { HowItWorksSection } from '@/features/home/components/how-it-works-section';
import { TrustedBySection } from '@/features/home/components/trusted-by-section';
import { TestimonialsSection } from '@/features/home/components/testimonials-section';
import { FaqSection } from '@/features/home/components/faq-section';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { JsonLd } from '@/components/common/json-ld';
import { FAQ_ITEMS } from '@/data/home-content';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import { buildFaqSchema, buildProductItemListSchema } from '@/lib/seo';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';
import { WelcomeInquiryModal } from '@/features/home/components/welcome-inquiry-modal';

export default function HomePage() {

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <JsonLd data={buildFaqSchema(FAQ_ITEMS)} />
      <JsonLd
        data={buildProductItemListSchema(
          INITIAL_PRODUCTS,
          'Featured Industrial OEM Spares & Automation Equipment'
        )}
      />
      {/* Toast Notifications */}
      <ToastContainer />

      {/* Unified Professional Header & Navigation */}
      <MainHeader />

      {/* Hero Banner */}
      <HeroBanner />

      {/* About oemeasy.com (2-Column Precision & Verification Showcase) */}
      <AboutSection />

      {/* Simple 4-Step Procurement Flow */}
      <HowItWorksSection />

      {/* Featured Category Carousel (Electrical Equipment & Supplies) */}
      <CategoryCarousel categoryName="Electrical Equipment & Supplies" />

      {/* 3D Showcase Carousel (Industrial Automation & Motion Control) */}
      <AutomationShowcaseCarousel />

      {/* Asymmetric Showcase (Test & Measurement Equipment) */}
      <TestMeasurementShowcase />

      {/* Verified OEM Brands Infinite Marquee */}
      <BrandsShowcase />

      {/* Trusted By Animated Metrics & Sectors */}
      <TrustedBySection />

      {/* Verified Buyer Testimonials Carousel */}
      <TestimonialsSection />

      {/* Frequently Asked Questions Accordion */}
      <FaqSection />

      {/* Interactive Modals & Slide-over Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />
      <WelcomeInquiryModal />

      {/* Footer */}
      <Footer />
    </div>
  );
}
