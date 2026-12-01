import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CurrencyCode } from '@/types';

interface CurrencyState {
  currency: CurrencyCode;
  rate: number;
  toggleCurrency: () => void;
  formatPrice: (usdAmount: number) => string;
}

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set, get) => ({
      currency: 'USD',
      rate: 84, // 1 USD = 84 INR
      toggleCurrency: () => {
        set((state) => ({
          currency: state.currency === 'USD' ? 'INR' : 'USD',
        }));
      },
      formatPrice: (usdAmount: number) => {
        const { currency, rate } = get();
        if (currency === 'INR') {
          const inr = Math.round(usdAmount * rate);
          return '₹' + inr.toLocaleString('en-IN');
        }
        return (
          '$' +
          Number(usdAmount).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })
        );
      },
    }),
    {
      name: 'oemeasy-currency',
    }
  )
);
