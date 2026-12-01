import { create } from 'zustand';

export type DrawerType = 'cart' | 'watchlist' | null;
export type ModalType = 'product' | 'sell' | 'auth' | null;
export type ToastType = 'info' | 'success' | 'warn' | 'error';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

interface UIState {
  // Drawers
  activeDrawer: DrawerType;
  openDrawer: (drawer: DrawerType) => void;
  closeDrawer: () => void;

  // Modals
  activeModal: ModalType;
  selectedProductId: number | null;
  authModalMode: 'signin' | 'register';
  openProductModal: (productId: number) => void;
  openSellModal: () => void;
  openAuthModal: (mode?: 'signin' | 'register') => void;
  closeModal: () => void;

  // Mobile filters
  isMobileFiltersOpen: boolean;
  toggleMobileFilters: () => void;
  closeMobileFilters: () => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeDrawer: null,
  openDrawer: (drawer) => set({ activeDrawer: drawer }),
  closeDrawer: () => set({ activeDrawer: null }),

  activeModal: null,
  selectedProductId: null,
  authModalMode: 'signin',
  openProductModal: (productId) =>
    set({ activeModal: 'product', selectedProductId: productId }),
  openSellModal: () => set({ activeModal: 'sell' }),
  openAuthModal: (mode = 'signin') =>
    set({ activeModal: 'auth', authModalMode: mode }),
  closeModal: () => set({ activeModal: null, selectedProductId: null }),

  isMobileFiltersOpen: false,
  toggleMobileFilters: () =>
    set((state) => ({ isMobileFiltersOpen: !state.isMobileFiltersOpen })),
  closeMobileFilters: () => set({ isMobileFiltersOpen: false }),

  toasts: [],
  showToast: (message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }],
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, 3500);
  },
  removeToast: (id: string) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));
