import type { BuyingFormat, Category, Condition, Product } from './product.types';
import type { SortOption } from './filter.types';
import type { CategoryDivision } from '@/lib/categories-data';
import type { FaqItem } from '@/lib/home-data';

export type { SortOption };

export interface ProductPageQuery {
  page: number;
  limit: number;
  category: Category | 'All';
  buyingFormat: BuyingFormat | 'All';
  conditions: Condition[];
  brands: string[];
  isDeal: boolean;
  q: string;
  sortBy: SortOption;
}

export interface ProductPaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface CatalogFacets {
  totalCatalog: number;
  categoryCounts: Record<string, number>;
  availableBrands: string[];
}

export interface CatalogCacheInfo {
  status: 'HIT' | 'MISS';
  source: 'page-memory-cache' | 'chunk-loader';
  loadedChunks: string[];
  chunkCacheHits: string[];
  chunkCacheMisses: string[];
  cachedChunksInMemory: number;
  cachedPagesInMemory: number;
}

export interface PaginatedProductsResponse {
  items: Product[];
  pagination: ProductPaginationMeta;
  facets: CatalogFacets;
  cache: CatalogCacheInfo;
}

export interface CategoriesApiResponse {
  divisions: CategoryDivision[];
  faqs: FaqItem[];
  cache: {
    status: 'HIT' | 'MISS';
    source: 'category-memory-cache' | 'disk-json';
  };
}
