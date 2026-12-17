'use client';

import React, { useActionState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import {
  authenticateSeoAuditAction,
  type SeoAuthActionState,
} from '@/app/seo-details/actions';
import { KeyRound, Lock, Mail, ShieldAlert, ShieldCheck } from 'lucide-react';

interface SeoAuthGateProps {
  configured: boolean;
}

const INITIAL_STATE: SeoAuthActionState = { authenticated: false, error: null };

export function SeoAuthGate({ configured }: SeoAuthGateProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    authenticateSeoAuditAction,
    INITIAL_STATE
  );

  useEffect(() => {
    if (state.authenticated) {
      router.refresh();
    }
  }, [state.authenticated, router]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-gray-900 font-sans">
      <MainHeader />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-200/90 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6 sm:p-7">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-3">
              <Lock className="w-3.5 h-3.5 text-blue-300" />
              <span>Restricted Internal Console</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight">
              SEO Details Authorization
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
              This internal audit view contains project metadata, verification IDs, and technical configuration details. Sign in with an authorized account to continue.
            </p>
          </div>

          <div className="p-6 sm:p-7 space-y-5">
            {!configured ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-2">
                <div className="flex items-center gap-2 font-extrabold text-sm">
                  <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Access Not Configured</span>
                </div>
                <p className="leading-relaxed">
                  Set{' '}
                  <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">
                    SEO_AUDIT_ACCESS_KEY
                  </code>{' '}
                  (and optionally{' '}
                  <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">
                    SEO_AUDIT_ADMIN_EMAILS
                  </code>{' '}
                  and{' '}
                  <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">
                    SEO_AUDIT_SESSION_SECRET
                  </code>
                  ) in your server environment to unlock this route.
                </p>
              </div>
            ) : (
              <form action={formAction} className="space-y-4">
                <div>
                  <label
                    htmlFor="seo-auth-email"
                    className="block text-xs font-bold text-gray-700 mb-1.5"
                  >
                    Authorized Team Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="seo-auth-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="seo@oemeasy.com"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-ebayBlue"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="seo-auth-key"
                    className="block text-xs font-bold text-gray-700 mb-1.5"
                  >
                    SEO Audit Access Key
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="seo-auth-key"
                      name="accessKey"
                      type="password"
                      required
                      autoComplete="current-password"
                      placeholder="Enter server access key"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-ebayBlue"
                    />
                  </div>
                </div>

                {state.error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 flex items-start gap-2"
                  >
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{state.error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full py-2.5 px-4 rounded-xl bg-ebayBlue text-white font-bold text-sm hover:bg-blue-700 transition disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {isPending ? 'Verifying Authorization...' : 'Unlock SEO Details'}
                  </span>
                </button>
              </form>
            )}

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <span>noindex, nofollow protected route</span>
              <Link href="/" className="font-semibold text-ebayBlue hover:underline">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
