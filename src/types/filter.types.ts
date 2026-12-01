import { BuyingFormat, Category, Condition } from './product.types';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'ending-soon';

export interface FilterState {
  category: Category | 'All';
  buyingFormat: BuyingFormat | 'All';
  conditions: Condition[];
  brands: string[];
  isDeal: boolean;
  searchQuery: string;
  sortBy: SortOption;
}
