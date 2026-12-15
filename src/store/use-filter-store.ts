import { create } from 'zustand';
import { BuyingFormat, Category, Condition, FilterState, SortOption } from '@/types';

interface FilterStoreState extends FilterState {
  page: number;
  setPage: (page: number) => void;
  setCategory: (category: Category | 'All') => void;
  setBuyingFormat: (format: BuyingFormat | 'All') => void;
  toggleCondition: (condition: Condition) => void;
  toggleBrand: (brand: string) => void;
  setBrands: (brands: string[]) => void;
  setIsDeal: (isDeal: boolean) => void;
  toggleDailyDeals: () => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sort: SortOption) => void;
  resetFilters: () => void;
}

const initialFilterState: FilterState = {
  category: 'All',
  buyingFormat: 'All',
  conditions: [],
  brands: [],
  isDeal: false,
  searchQuery: '',
  sortBy: 'featured',
};

export const useFilterStore = create<FilterStoreState>((set) => ({
  ...initialFilterState,
  page: 1,
  setPage: (page) => set({ page: Math.max(1, page) }),
  setCategory: (category) => set({ category, page: 1 }),
  setBuyingFormat: (buyingFormat) => set({ buyingFormat, page: 1 }),
  toggleCondition: (condition) =>
    set((state) => {
      const exists = state.conditions.includes(condition);
      return {
        page: 1,
        conditions: exists
          ? state.conditions.filter((c) => c !== condition)
          : [...state.conditions, condition],
      };
    }),
  toggleBrand: (brand) =>
    set((state) => {
      const exists = state.brands.includes(brand);
      return {
        page: 1,
        brands: exists
          ? state.brands.filter((b) => b !== brand)
          : [...state.brands, brand],
      };
    }),
  setBrands: (brands) => set({ brands, page: 1 }),
  setIsDeal: (isDeal) => set({ isDeal, page: 1 }),
  toggleDailyDeals: () => set((state) => ({ isDeal: !state.isDeal, page: 1 })),
  setSearchQuery: (searchQuery) => set({ searchQuery, page: 1 }),
  setSortBy: (sortBy) => set({ sortBy, page: 1 }),
  resetFilters: () => set({ ...initialFilterState, page: 1 }),
}));
