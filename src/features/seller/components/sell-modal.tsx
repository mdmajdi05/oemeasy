'use client';

import React, { useState } from 'react';
import { useUIStore, useProductStore } from '@/store';
import { Category, Condition, BuyingFormat, SvgType } from '@/types';
import { X } from 'lucide-react';

export function SellModal() {
  const { activeModal, closeModal, showToast } = useUIStore();
  const { addProduct } = useProductStore();

  const [title, setTitle] = useState('');
  const [mpn, setMpn] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<Category>('Industrial Automation & Motion Control');
  const [condition, setCondition] = useState<Condition>('New - Factory Sealed');
  const [buyingFormat, setBuyingFormat] = useState<BuyingFormat>('Buy It Now');
  const [price, setPrice] = useState('');
  const [shipping, setShipping] = useState('Free 2-Day Shipping');
  const [seller, setSeller] = useState('');
  const [datasheet, setDatasheet] = useState('');

  if (activeModal !== 'sell') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const priceNum = parseFloat(price);
    if (!priceNum || isNaN(priceNum)) {
      showToast('Please enter a valid numeric price.', 'warn');
      return;
    }

    const svgMap: Record<Category, SvgType> = {
      'Electrical Equipment & Supplies': 'mcb',
      'Industrial Automation & Motion Control': 'plc',
      'Test & Measurement': 'multimeter',
      'Test & Measurement Equipment': 'multimeter',
    };

    const newProduct = addProduct({
      title,
      mpn,
      brand: brand || 'OEM Industrial',
      category,
      condition,
      buyingFormat,
      price: priceNum,
      shipping: shipping || 'Standard Freight Dispatch',
      seller: seller || 'Direct_Industrial_Seller',
      sellerFeedback: '100%',
      location: 'Warehouse Hub',
      svgType: svgMap[category] || 'plc',
      warranty: '12-Month Seller Warranty',
      datasheet: datasheet || 'Standard Factory Datasheet Verified',
      specs: {
        MPN: mpn,
        Brand: brand || 'OEM',
        Condition: condition,
        Category: category,
      },
      isDeal: false,
      bids: buyingFormat === 'Auction' ? 1 : undefined,
      timeLeft: buyingFormat === 'Auction' ? '3d left' : undefined,
    });

    showToast(`Listing "${newProduct.title}" created live!`, 'success');
    closeModal();

    // Scroll down to grid so seller sees their listing immediately
    const grid = document.getElementById('marketplaceSection');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 bg-surface">
          <div>
            <h3 className="font-extrabold text-gray-900 text-lg">
              Sell on OEMeasy.com
            </h3>
            <p className="text-xs text-gray-500">
              List industrial electrical, automation, or test equipment live
            </p>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-full hover:bg-gray-200 text-gray-600 transition cursor-pointer"
            aria-label="Close sell modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Product Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Siemens SINAMICS V20 1.5kW Inverter Drive"
              className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Manufacturer Part Number (MPN) *
              </label>
              <input
                type="text"
                required
                value={mpn}
                onChange={(e) => setMpn(e.target.value)}
                placeholder="e.g. 6SL3210-5BE21-5UV0"
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Brand *
              </label>
              <input
                type="text"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. Siemens, Fluke, ABB"
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                required
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-ebayBlue"
              >
                <option value="Electrical Equipment & Supplies">
                  Electrical Equipment &amp; Supplies
                </option>
                <option value="Industrial Automation & Motion Control">
                  Industrial Automation &amp; Motion Control
                </option>
                <option value="Test & Measurement">Test &amp; Measurement</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Condition *
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as Condition)}
                required
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-ebayBlue"
              >
                <option value="New - Factory Sealed">New - Factory Sealed</option>
                <option value="New - Open Box">New - Open Box</option>
                <option value="Seller Refurbished">Seller Refurbished</option>
                <option value="Used">Used</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Buying Format *
              </label>
              <select
                value={buyingFormat}
                onChange={(e) => setBuyingFormat(e.target.value as BuyingFormat)}
                required
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-ebayBlue"
              >
                <option value="Buy It Now">Buy It Now</option>
                <option value="Make an Offer">Make an Offer</option>
                <option value="Auction">Auction</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Price (USD $) *
              </label>
              <input
                type="number"
                step="0.01"
                min="1"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="249.00"
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Seller Name / Company
            </label>
            <input
              type="text"
              value={seller}
              onChange={(e) => setSeller(e.target.value)}
              placeholder="e.g. IndustrialSpares_Global"
              className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-ebayBlue"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Shipping Option
            </label>
            <input
              type="text"
              value={shipping}
              onChange={(e) => setShipping(e.target.value)}
              placeholder="e.g. Free 2-Day Air Freight"
              className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-ebayBlue"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Datasheet Summary / Certifications
            </label>
            <textarea
              rows={2}
              value={datasheet}
              onChange={(e) => setDatasheet(e.target.value)}
              placeholder="e.g. CE / UL Listed • Original Factory Box • Tested 100% OK"
              className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-ebayBlue"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold py-3 rounded-full text-sm shadow-md transition active:scale-[0.99] cursor-pointer"
            >
              List Item on Marketplace
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
