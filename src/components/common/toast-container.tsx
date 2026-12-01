'use client';

import React from 'react';
import { useUIStore } from '@/store';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';

export function ToastContainer() {
  const { toasts, removeToast } = useUIStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          info: <Info className="w-5 h-5 text-ebayBlue shrink-0" />,
          success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
          warn: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
          error: <XCircle className="w-5 h-5 text-ebayRed shrink-0" />,
        };

        const borders = {
          info: 'border-blue-200 bg-white text-gray-800',
          success: 'border-emerald-200 bg-emerald-50 text-emerald-950',
          warn: 'border-amber-200 bg-amber-50 text-amber-950',
          error: 'border-red-200 bg-red-50 text-red-950',
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 p-3.5 rounded-xl border shadow-lg transition-all transform duration-200 translate-y-0 ${borders[toast.type]}`}
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
              {icons[toast.type]}
              <span>{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 hover:text-gray-700 transition"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
