'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  RFQ_CONDITIONS,
  RFQ_URGENCIES,
  SAMPLE_BOM_PRESETS,
  RfqLineItem,
} from '@/data/rfq-content';
import { CONTACT_DETAILS } from '@/data/contact-content';
import { useUIStore } from '@/store';
import {
  Plus,
  Trash2,
  ClipboardPaste,
  Send,
  CheckCircle2,
  ShieldCheck,
  Clock,
  FileCheck,
  Phone,
  MessageCircle,
  Sparkles,
  Copy,
} from 'lucide-react';

function createLineId(prefix: string, idx: number): string {
  return `${prefix}-${idx}-${Math.random().toString(36).slice(2, 7)}`;
}

function RfqBomBuilderInner() {
  const searchParams = useSearchParams();
  const { showToast } = useUIStore();

  const initialMpn = searchParams.get('mpn')?.trim() || '';
  const initialBrand = searchParams.get('brand')?.trim() || '';

  const [items, setItems] = useState<RfqLineItem[]>(() => [
    {
      id: 'line-init-1',
      mpn: initialMpn,
      brand: initialBrand,
      quantity: 1,
      condition: RFQ_CONDITIONS[0],
    },
  ]);

  const [showBulkPaste, setShowBulkPaste] = useState(false);
  const [bulkText, setBulkText] = useState('');

  // Buyer & Company Details
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [country, setCountry] = useState('');
  const [urgency, setUrgency] = useState(RFQ_URGENCIES[0]);
  const [notes, setNotes] = useState('');

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleAddRow = () => {
    setItems((prev) => [
      ...prev,
      {
        id: createLineId('line', prev.length + 1),
        mpn: '',
        brand: '',
        quantity: 1,
        condition: RFQ_CONDITIONS[0],
      },
    ]);
  };

  const handleRemoveRow = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateRow = (
    id: string,
    field: keyof Omit<RfqLineItem, 'id'>,
    value: string | number
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleLoadPreset = (presetId: string) => {
    const preset = SAMPLE_BOM_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;

    setItems(
      preset.items.map((item, idx) => ({
        id: createLineId(presetId, idx),
        ...item,
      }))
    );
    showToast(`Loaded "${preset.label}" (${preset.items.length} MPN lines)`, 'info');
  };

  const handleParseBulkPaste = () => {
    const rawLines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    if (rawLines.length === 0) {
      showToast('Paste at least one line (e.g. 6ES7214-1AG40-0XB0, Siemens, 4).', 'error');
      return;
    }

    const parsed: RfqLineItem[] = rawLines.map((line, idx) => {
      const parts = line.split(/[,\t;]+/).map((p) => p.trim());
      const mpn = parts[0] || '';
      const brand = parts[1] || '';
      const qtyRaw = parseInt(parts[2] || '1', 10);
      const quantity = Number.isFinite(qtyRaw) && qtyRaw > 0 ? qtyRaw : 1;

      return {
        id: createLineId('bulk', idx),
        mpn,
        brand,
        quantity,
        condition: RFQ_CONDITIONS[0],
      };
    });

    setItems(parsed);
    setBulkText('');
    setShowBulkPaste(false);
    showToast(`Parsed ${parsed.length} BOM line items into the table.`, 'success');
  };

  const validItems = items.filter((item) => item.mpn.trim().length > 0);
  const totalUnits = items.reduce(
    (sum, item) => sum + (Number(item.quantity) > 0 ? Number(item.quantity) : 0),
    0
  );

  const handleSubmitRfq = (e: React.FormEvent) => {
    e.preventDefault();

    if (validItems.length === 0) {
      showToast('Please enter at least one Part Number (MPN).', 'error');
      return;
    }

    if (
      !fullName.trim() ||
      !workEmail.trim() ||
      !companyName.trim() ||
      !country.trim()
    ) {
      showToast(
        'Please complete Full Name, Work Email, Company Name, and Country.',
        'error'
      );
      return;
    }

    const refId = `RFQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const subject = encodeURIComponent(
      `[${refId}] Formal BOM Quote Request - ${companyName.trim()} (${validItems.length} Lines)`
    );

    const bomRowsText = validItems
      .map(
        (item, idx) =>
          `${idx + 1}. MPN: ${item.mpn.trim()} | Brand: ${
            item.brand.trim() || 'Any OEM'
          } | Qty: ${item.quantity} | Condition: ${item.condition}`
      )
      .join('\n');

    const body = encodeURIComponent(
      [
        `Reference ID: ${refId}`,
        `Company: ${companyName.trim()}`,
        `GST / Tax ID: ${gstNumber.trim() || 'N/A'}`,
        `Contact Name: ${fullName.trim()}`,
        `Work Email: ${workEmail.trim()}`,
        `Phone / WhatsApp: ${phone.trim() || 'N/A'}`,
        `Destination Country: ${country.trim()}`,
        `Dispatch Urgency: ${urgency}`,
        '',
        '--- BILL OF MATERIALS (BOM) ---',
        bomRowsText,
        '',
        `Additional Notes: ${notes.trim() || 'None'}`,
      ].join('\n')
    );

    const cc = CONTACT_DETAILS.ccEmails.join(',');
    window.location.href = `mailto:${CONTACT_DETAILS.primaryEmail}?cc=${encodeURIComponent(
      cc
    )}&subject=${subject}&body=${body}`;

    setSubmittedRef(refId);
    showToast(`RFQ ${refId} prepared for quotation desk!`, 'success');
  };

  const handleCopyRef = async () => {
    if (!submittedRef || typeof navigator === 'undefined') return;
    try {
      await navigator.clipboard.writeText(submittedRef);
      showToast(`Copied ${submittedRef} to clipboard.`, 'info');
    } catch {
      showToast(`Reference ID: ${submittedRef}`, 'info');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* ==================== LEFT: MULTI-LINE BOM & COMPANY FORM ==================== */}
      <div className="lg:col-span-8 space-y-6">
        {submittedRef && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-black text-emerald-950">
                    Quotation Request Ready:
                  </span>
                  <span className="font-mono text-xs font-extrabold bg-white border border-emerald-300 text-emerald-800 px-2.5 py-0.5 rounded-md">
                    {submittedRef}
                  </span>
                </div>
                <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                  Your mail client opened with all {validItems.length} BOM line
                  items ({totalUnits} total units) addressed to{' '}
                  <strong>{CONTACT_DETAILS.primaryEmail}</strong>. Our engineers
                  respond within 2–4 business hours.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyRef}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3.5 py-2 rounded-xl transition shrink-0 self-start sm:self-center cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Ref</span>
            </button>
          </div>
        )}

        <form onSubmit={handleSubmitRfq} className="space-y-6">
          {/* ---------- SECTION A: BILL OF MATERIALS TABLE ---------- */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-slate-950">
                  1. Bill of Materials (Part Numbers &amp; Quantities)
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Add multiple OEM part numbers (MPNs) or paste a comma-separated
                  BOM list.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowBulkPaste((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-ebayBlue bg-blue-50 hover:bg-blue-100 border border-blue-200/80 px-3.5 py-2 rounded-xl transition self-start sm:self-center cursor-pointer"
              >
                <ClipboardPaste className="w-3.5 h-3.5" />
                <span>{showBulkPaste ? 'Hide Bulk Paste' : 'Bulk Paste BOM'}</span>
              </button>
            </div>

            {/* Quick Sample BOM Loaders */}
            <div className="flex flex-wrap items-center gap-2 mb-5 pb-4 border-b border-gray-100">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500">
                <Sparkles className="w-3 h-3 text-ebayBlue" />
                Sample BOMs:
              </span>
              {SAMPLE_BOM_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleLoadPreset(preset.id)}
                  className="text-[11px] font-bold text-slate-700 hover:text-ebayBlue bg-slate-100 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 px-3 py-1 rounded-full transition cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Bulk Paste Box */}
            {showBulkPaste && (
              <div className="mb-5 bg-slate-50 border border-blue-200 rounded-xl p-4 space-y-3">
                <div className="text-xs font-bold text-slate-800">
                  Paste one item per line:{' '}
                  <span className="font-mono text-ebayBlue">
                    MPN, Brand, Quantity
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  placeholder={`6ES7214-1AG40-0XB0, Siemens, 4\nFLUKE-87-5, Fluke, 2\nA9F74332, Schneider Electric, 10`}
                  className="w-full font-mono text-xs bg-white border border-gray-300 rounded-xl p-3 text-slate-900 placeholder-gray-400 focus:outline-none focus:border-ebayBlue"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowBulkPaste(false)}
                    className="text-xs font-semibold text-gray-600 px-3 py-1.5 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleParseBulkPaste}
                    className="bg-ebayBlue hover:bg-ebayBlueHover text-white text-xs font-bold px-4 py-1.5 rounded-lg transition cursor-pointer"
                  >
                    Parse Lines into BOM
                  </button>
                </div>
              </div>
            )}

            {/* Dynamic BOM Rows */}
            <div className="space-y-3">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-slate-50/80 border border-gray-200/80 rounded-xl p-3.5"
                >
                  <div className="md:col-span-4">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Part Number (MPN) #{idx + 1}{' '}
                      <span className="text-ebayRed">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={item.mpn}
                      onChange={(e) =>
                        handleUpdateRow(item.id, 'mpn', e.target.value)
                      }
                      placeholder="e.g. 6ES7214-1AG40-0XB0"
                      className="w-full font-mono text-xs bg-white border border-gray-200 rounded-lg px-3 py-2 text-slate-900 placeholder-gray-400 focus:outline-none focus:border-ebayBlue"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      OEM Brand
                    </label>
                    <input
                      type="text"
                      value={item.brand}
                      onChange={(e) =>
                        handleUpdateRow(item.id, 'brand', e.target.value)
                      }
                      placeholder="e.g. Siemens"
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg px-3 py-2 text-slate-900 placeholder-gray-400 focus:outline-none focus:border-ebayBlue"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Qty <span className="text-ebayRed">*</span>
                    </label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={item.quantity}
                      onChange={(e) =>
                        handleUpdateRow(
                          item.id,
                          'quantity',
                          Math.max(1, parseInt(e.target.value || '1', 10))
                        )
                      }
                      className="w-full font-mono text-xs bg-white border border-gray-200 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-ebayBlue"
                    />
                  </div>

                  <div className="md:col-span-3 flex items-end gap-2">
                    <div className="flex-1">
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Condition
                      </label>
                      <select
                        value={item.condition}
                        onChange={(e) =>
                          handleUpdateRow(item.id, 'condition', e.target.value)
                        }
                        className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 text-slate-900 focus:outline-none focus:border-ebayBlue cursor-pointer"
                      >
                        {RFQ_CONDITIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(item.id)}
                        aria-label={`Remove line ${idx + 1}`}
                        className="p-2 rounded-lg border border-gray-200 bg-white text-gray-400 hover:text-ebayRed hover:border-red-200 transition cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddRow}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-ebayBlue hover:text-white bg-transparent hover:bg-ebayBlue border-2 border-ebayBlue px-4 py-2 rounded-full transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Another Part Line</span>
            </button>
          </div>

          {/* ---------- SECTION B: COMPANY & LOGISTICS DETAILS ---------- */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs p-5 sm:p-7 space-y-5">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-950">
                2. Company, Tax &amp; Delivery Details
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Used to prepare your formal PDF / Proforma quotation with freight
                estimates.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Full Name <span className="text-ebayRed">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Rajeshwari Kulkarni"
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Work Email <span className="text-ebayRed">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="procurement@plantcompany.com"
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Company Name <span className="text-ebayRed">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Apex Precision Automation Pvt. Ltd."
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Destination Country <span className="text-ebayRed">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="India / UAE / USA / Germany"
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  GST / VAT / Tax ID (Optional)
                </label>
                <input
                  type="text"
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value)}
                  placeholder="e.g. 27AABCU9603R1ZM"
                  className="w-full font-mono bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Dispatch Urgency &amp; Timeline
              </label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-ebayBlue cursor-pointer"
              >
                {RFQ_URGENCIES.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Technical Notes / Target Budget (Optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention firmware version requirements, NIST calibration certificates, or target delivery date..."
                className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3.5 text-xs sm:text-sm text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Submit Formal RFQ Quotation</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* ==================== RIGHT: LIVE RFQ SUMMARY & URGENT DESK ==================== */}
      <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-6">
          <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-4">
            Live RFQ Summary
          </h3>

          <div className="space-y-3 text-xs border-b border-gray-100 pb-4 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-500">Part Lines Entered</span>
              <span className="font-mono font-black text-slate-950">
                {validItems.length} / {items.length}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-500">Total Hardware Units</span>
              <span className="font-mono font-black text-ebayBlue">
                {totalUnits} Units
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-500 shrink-0">Priority Tier</span>
              <span className="font-bold text-emerald-700 text-right truncate">
                {urgency.split(' (')[0]}
              </span>
            </div>
          </div>

          <div className="space-y-2.5 text-xs text-gray-600">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-ebayBlue shrink-0 mt-0.5" />
              <span>Formal quote turnaround in 2–4 business hours</span>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>100% Anti-counterfeit &amp; 30-day escrow protection</span>
            </div>
            <div className="flex items-start gap-2">
              <FileCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>GST / commercial export invoices &amp; calibration certs</span>
            </div>
          </div>
        </div>

        {/* Urgent Line-Down Support Card */}
        <div className="bg-blue-50/60 rounded-2xl border border-blue-200/70 p-5 space-y-3">
          <h3 className="text-sm font-black text-slate-950">
            Emergency Line-Down?
          </h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            For immediate same-day air cargo dispatch on PLC CPUs, contactors, or
            VFDs, reach our sourcing desk directly:
          </p>

          <div className="space-y-2">
            <a
              href={CONTACT_DETAILS.phoneHref}
              className="flex items-center gap-2.5 bg-white hover:bg-blue-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 transition"
            >
              <Phone className="w-4 h-4 text-ebayBlue" />
              <span className="font-mono">{CONTACT_DETAILS.phoneDisplay}</span>
            </a>

            <a
              href={CONTACT_DETAILS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-emerald-800 transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Sourcing Desk</span>
            </a>
          </div>

          <div className="pt-2 border-t border-blue-200/60 text-xs">
            <Link
              href="/categories"
              className="font-bold text-ebayBlue hover:underline"
            >
              Or browse in-stock fixed-price SKUs →
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}

export function RfqBomBuilder() {
  return (
    <Suspense
      fallback={
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center text-sm text-gray-500">
          Loading RFQ BOM Builder...
        </div>
      }
    >
      <RfqBomBuilderInner />
    </Suspense>
  );
}
