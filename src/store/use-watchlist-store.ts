import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WatchlistState {
  productIds: number[];
  toggleWatchlist: (productId: number) => boolean; // returns true if added, false if removed
  isWatchlisted: (productId: number) => boolean;
  getCount: () => number;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      productIds: [201, 301], // Default pre-saved popular items
      toggleWatchlist: (productId: number) => {
        let added = false;
        set((state) => {
          if (state.productIds.includes(productId)) {
            added = false;
            return {
              productIds: state.productIds.filter((id) => id !== productId),
            };
          } else {
            added = true;
            return {
              productIds: [...state.productIds, productId],
            };
          }
        });
        return added;
      },
      isWatchlisted: (productId: number) => {
        return get().productIds.includes(productId);
      },
      getCount: () => {
        return get().productIds.length;
      },
    }),
    {
      name: 'oemeasy-watchlist',
    }
  )
);
