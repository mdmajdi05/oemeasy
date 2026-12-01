'use client';

import React, { useState, useEffect } from 'react';
import { useUIStore, useAuthStore } from '@/store';
import { X, Lock } from 'lucide-react';

export function AuthModal() {
  const { activeModal, authModalMode, openAuthModal, closeModal, showToast } =
    useUIStore();
  const { signIn } = useAuthStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('industrial2026');

  useEffect(() => {
    if (authModalMode === 'signin') {
      setName('Alex Miller');
      setEmail('alex@industrialcorp.com');
    } else {
      setName('');
      setEmail('');
    }
  }, [authModalMode]);

  if (activeModal !== 'auth') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name || (authModalMode === 'signin' ? 'Alex Miller' : 'Industrial Buyer');
    const finalEmail = email || 'buyer@oemeasy.com';

    signIn(finalName, finalEmail);
    showToast(
      `Welcome, ${finalName}! Session authenticated.`,
      'success'
    );
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl overflow-hidden my-auto">
        {/* Modal Header Tabs */}
        <div className="flex items-center justify-between border-b border-gray-200 bg-surface px-5 py-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => openAuthModal('signin')}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer ${
                authModalMode === 'signin'
                  ? 'bg-ebayBlue text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => openAuthModal('register')}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer ${
                authModalMode === 'register'
                  ? 'bg-ebayBlue text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Register
            </button>
          </div>
          <button
            onClick={closeModal}
            className="p-1 rounded-full hover:bg-gray-200 text-gray-600 transition cursor-pointer"
            aria-label="Close auth modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Business or Personal Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma / Apex Controls"
              className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-ebayBlue"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="buyer@company.com"
              className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-ebayBlue"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Password
            </label>
            <div className="relative flex items-center">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-ebayBlue pr-8"
              />
              <Lock className="w-4 h-4 text-gray-400 absolute right-3 pointer-events-none" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-ebayBlue hover:bg-ebayBlueHover text-white font-semibold py-2.5 rounded-full text-sm transition shadow-sm cursor-pointer"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
