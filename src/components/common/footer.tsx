'use client';

import React from 'react';
import Link from 'next/link';
import { useFilterStore, useUIStore } from '@/store';
import { ShieldCheck, ClipboardCheck, Zap } from 'lucide-react';

export function Footer() {
  const { setCategory, setBuyingFormat } = useFilterStore();
  const { openSellModal, openAuthModal, showToast } = useUIStore();

  const scrollToGrid = () => {
    const grid = document.getElementById('marketplaceSection');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-surface border-t border-gray-200 mt-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Buyer Protection Trust Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-8 mb-8 border-b border-gray-200">
          <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-ebayBlue flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900">
                oemeasy Money Back Guarantee
              </h4>
              <p className="text-xs text-gray-600 mt-0.5">
                Get the exact MPN &amp; condition you ordered, or your full
                payment back.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900">
                Calibrated &amp; Inspected Stock
              </h4>
              <p className="text-xs text-gray-600 mt-0.5">
                Test instruments with NIST/ISO calibration options &amp;
                verified datasheets.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900">
                Express Industrial Freight
              </h4>
              <p className="text-xs text-gray-600 mt-0.5">
                Same-day dispatch available on critical plant-down automation
                spares.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs sm:text-sm">
          <div>
            <div className="text-xl font-extrabold mb-2">
              <span className="text-ebayRed">o</span>
              <span className="text-ebayBlue">e</span>
              <span className="text-ebayYellow">m</span>
              <span className="text-ebayGreen">e</span>
              <span className="text-ebayRed">a</span>
              <span className="text-ebayBlue">s</span>
              <span className="text-ebayGreen">y</span>
              <span className="text-gray-500 text-xs font-bold ml-0.5">.com</span>
            </div>
            <p className="text-gray-600 text-xs leading-relaxed">
              The B2B/B2C industrial marketplace for electrical switchgear,
              factory automation, motion control, and precision test &amp;
              measurement equipment.
            </p>
          </div>

          <div>
            <h5 className="font-bold text-gray-900 mb-3">Core Categories</h5>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link
                  href="/"
                  onClick={() => {
                    setCategory('Electrical Equipment & Supplies');
                    scrollToGrid();
                  }}
                  className="hover:text-ebayBlue hover:underline text-left cursor-pointer"
                >
                  Electrical Equipment &amp; Supplies
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  onClick={() => {
                    setCategory('Industrial Automation & Motion Control');
                    scrollToGrid();
                  }}
                  className="hover:text-ebayBlue hover:underline text-left cursor-pointer"
                >
                  Industrial Automation &amp; Motion Control
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  onClick={() => {
                    setCategory('Test & Measurement');
                    scrollToGrid();
                  }}
                  className="hover:text-ebayBlue hover:underline text-left cursor-pointer"
                >
                  Test &amp; Measurement
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-gray-900 mb-3">Platform &amp; Trade</h5>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link href="/about" className="hover:text-ebayBlue hover:underline cursor-pointer">
                  About oemeasy.com
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-ebayBlue hover:underline cursor-pointer">
                  Industrial Technical Blog
                </Link>
              </li>
              <li>
                <Link href="/rfq" className="hover:text-ebayBlue hover:underline cursor-pointer">
                  Bulk BOM Quotations (RFQ)
                </Link>
              </li>
              <li>
                <button
                  onClick={openSellModal}
                  className="hover:text-ebayBlue hover:underline cursor-pointer"
                >
                  List Surplus Inventory
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-gray-900 mb-3">Support &amp; Trust</h5>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link href="/contact" className="hover:text-ebayBlue hover:underline cursor-pointer">
                  Contact &amp; Emergency Support
                </Link>
              </li>
              <li>
                <button
                  onClick={() =>
                    showToast(
                      'Buyer Protection covers 100% of verified orders on oemeasy.com',
                      'info'
                    )
                  }
                  className="hover:text-ebayBlue hover:underline cursor-pointer"
                >
                  Buyer Protection Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    showToast(
                      'GST & Commercial Invoices are generated automatically at checkout.',
                      'info'
                    )
                  }
                  className="hover:text-ebayBlue hover:underline cursor-pointer"
                >
                  GST / Tax Invoicing
                </button>
              </li>
              <li>
                <button
                  onClick={() => openAuthModal('register')}
                  className="hover:text-ebayBlue hover:underline cursor-pointer"
                >
                  Create Business Account
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>&copy; 2026 oemeasy.com Industrial Marketplace. All rights reserved.</p>
          <p>Built for Electrical Engineers, Plant Buyers &amp; OEM Distributors.</p>
        </div>
      </div>
    </footer>
  );
}
