import { create } from 'zustand';
import { BuyingFormat, Category, Condition, FilterState, SortOption } from '@/types';

interface FilterStoreState extends FilterState {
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
  setCategory: (category) => set({ category }),
  setBuyingFormat: (buyingFormat) => set({ buyingFormat }),
  toggleCondition: (condition) =>
    set((state) => {
      const exists = state.conditions.includes(condition);
      return {
        conditions: exists
          ? state.conditions.filter((c) => c !== condition)
          : [...state.conditions, condition],
      };
    }),
  toggleBrand: (brand) =>
    set((state) => {
      const exists = state.brands.includes(brand);
      return {
        brands: exists
          ? state.brands.filter((b) => b !== brand)
          : [...state.brands, brand],
      };
    }),
  setBrands: (brands) => set({ brands }),
  setIsDeal: (isDeal) => set({ isDeal }),
  toggleDailyDeals: () => set((state) => ({ isDeal: !state.isDeal })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSortBy: (sortBy) => set({ sortBy }),
  resetFilters: () => set(initialFilterState),
}));
