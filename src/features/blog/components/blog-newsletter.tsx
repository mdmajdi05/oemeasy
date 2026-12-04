'use client';

import React, { useState } from 'react';
import { useUIStore } from '@/store';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

export function BlogNewsletter() {
  const { showToast } = useUIStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid work or engineering email.', 'error');
      return;
    }

    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to the weekly OEMeasy.com Engineering Digest!', 'success');
  };

  return (
    <section className="mt-12 bg-slate-50 rounded-2xl border border-gray-200/90 p-6 sm:p-10">
      <div className="max-w-4xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ebayBlue mb-2.5 shadow-2xs">
            <Mail className="w-3.5 h-3.5 text-ebayBlue" />
            <span>Weekly MRO Engineering Digest</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
            Get Calibration Guides &amp; Rare Surplus Alerts
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
            Join plant maintenance leads receiving technical teardown briefs
            and early notifications on hard-to-find Siemens, Allen-Bradley, and
            Fluke inventory.
          </p>
        </div>

        <div className="w-full lg:w-auto lg:min-w-[380px]">
          {subscribed ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-emerald-800">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                You are subscribed. Watch your inbox for our next MRO brief.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="engineer@company.com"
                className="flex-1 bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-gray-400 focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-500/10"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer shrink-0"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
