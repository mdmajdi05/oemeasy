import fs from 'node:fs/promises';
import path from 'node:path';
import type { CategoryDivision } from '@/lib/categories-data';
import type { FaqItem } from '@/lib/home-data';
import type { Product } from '@/types';
import type {
  CategoriesApiResponse,
  PaginatedProductsResponse,
  ProductPageQuery,
} from '@/types/catalog-api.types';

interface ChunkManifestEntry {
  id: number;
  file: string;
  startIndex: number;
  endIndex: number;
  count: number;
  categories: string[];
  brands: string[];
}

interface ProductsManifest {
  version: number;
  chunkSize: number;
  totalProducts: number;
  totalChunks: number;
  categoryCounts: Record<string, number>;
  brands: string[];
  chunks: ChunkManifestEntry[];
}

interface CategoriesDiskPayload {
  divisions: CategoryDivision[];
  faqs: FaqItem[];
}

interface CacheRecord<T> {
  value: T;
  expiresAt: number;
}

/** Bounded LRU + TTL in-memory cache so only hot chunks and active pages stay in RAM. */
class MemoryLruCache<T> {
  private readonly store = new Map<string, CacheRecord<T>>();

  constructor(
    private readonly maxEntries: number,
    private readonly ttlMs: number
  ) {}

  get(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    // Refresh recency for LRU eviction
    this.store.delete(key);
    this.store.set(key, entry);
    return entry.value;
  }

  set(key: string, value: T): void {
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= this.maxEntries) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey !== undefined) {
        this.store.delete(oldestKey);
      }
    }
    this.store.set(key, {
      value,
      expiresAt: Date.now() + this.ttlMs,
    });
  }

  get size(): number {
    return this.store.size;
  }
}

interface GlobalCatalogCacheState {
  manifestCache: MemoryLruCache<ProductsManifest>;
  chunkCache: MemoryLruCache<Product[]>;
  pageCache: MemoryLruCache<PaginatedProductsResponse>;
  categoriesCache: MemoryLruCache<CategoriesDiskPayload>;
}

const globalForCatalogCache = globalThis as typeof globalThis & {
  __oemeasyCatalogCache?: GlobalCatalogCacheState;
};

function getCaches(): GlobalCatalogCacheState {
  if (!globalForCatalogCache.__oemeasyCatalogCache) {
    const TEN_MINUTES_MS = 10 * 60 * 1000;
    globalForCatalogCache.__oemeasyCatalogCache = {
      manifestCache: new MemoryLruCache<ProductsManifest>(2, TEN_MINUTES_MS),
      chunkCache: new MemoryLruCache<Product[]>(16, TEN_MINUTES_MS),
      pageCache: new MemoryLruCache<PaginatedProductsResponse>(64, TEN_MINUTES_MS),
      categoriesCache: new MemoryLruCache<CategoriesDiskPayload>(2, TEN_MINUTES_MS),
    };
  }
  return globalForCatalogCache.__oemeasyCatalogCache;
}

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const PRODUCTS_DIR = path.join(DATA_DIR, 'products');

async function readJsonFromDir<T>(dir: string, fileName: string): Promise<T> {
  const safeName = path.basename(fileName);
  const fullPath = path.join(dir, safeName);
  const raw = await fs.readFile(fullPath, 'utf-8');
  return JSON.parse(raw) as T;
}

async function getManifest(): Promise<ProductsManifest> {
  const { manifestCache } = getCaches();
  const cached = manifestCache.get('manifest');
  if (cached) return cached;

  const parsed = await readJsonFromDir<ProductsManifest>(
    PRODUCTS_DIR,
    'products-manifest.json'
  );
  manifestCache.set('manifest', parsed);
  return parsed;
}

async function getChunk(
  fileName: string
): Promise<{ items: Product[]; hit: boolean }> {
  const { chunkCache } = getCaches();
  const cached = chunkCache.get(fileName);
  if (cached) {
    return { items: cached, hit: true };
  }

  const parsed = await readJsonFromDir<Product[]>(PRODUCTS_DIR, fileName);
  chunkCache.set(fileName, parsed);
  return { items: parsed, hit: false };
}

export async function getCategoriesCached(): Promise<CategoriesApiResponse> {
  const { categoriesCache } = getCaches();
  const cached = categoriesCache.get('categories');
  if (cached) {
    return {
      ...cached,
      cache: { status: 'HIT', source: 'category-memory-cache' },
    };
  }

  const parsed = await readJsonFromDir<CategoriesDiskPayload>(
    DATA_DIR,
    'categories.json'
  );
  categoriesCache.set('categories', parsed);
  return {
    ...parsed,
    cache: { status: 'MISS', source: 'disk-json' },
  };
}

function normalizeQueryKey(query: ProductPageQuery): string {
  return JSON.stringify({
    p: query.page,
    l: query.limit,
    c: query.category,
    f: query.buyingFormat,
    cn: [...query.conditions].sort(),
    b: [...query.brands].sort(),
    d: query.isDeal,
    q: query.q.trim().toLowerCase(),
    s: query.sortBy,
  });
}

function matchesProduct(product: Product, query: ProductPageQuery): boolean {
  if (query.category !== 'All' && product.category !== query.category) {
    return false;
  }
  if (query.buyingFormat !== 'All' && product.buyingFormat !== query.buyingFormat) {
    return false;
  }
  if (query.isDeal && !product.isDeal) {
    return false;
  }
  if (query.conditions.length > 0) {
    const match = query.conditions.some((cond) =>
      product.condition.toLowerCase().includes(cond.toLowerCase().split(' - ')[0])
    );
    if (!match) return false;
  }
  if (query.brands.length > 0 && !query.brands.includes(product.brand)) {
    return false;
  }
  if (query.q.trim()) {
    const needle = query.q.trim().toLowerCase();
    const hitTitle = product.title.toLowerCase().includes(needle);
    const hitMpn = product.mpn.toLowerCase().includes(needle);
    const hitBrand = product.brand.toLowerCase().includes(needle);
    const hitSpecs = Object.entries(product.specs).some(
      ([k, v]) =>
        k.toLowerCase().includes(needle) || v.toLowerCase().includes(needle)
    );
    if (!hitTitle && !hitMpn && !hitBrand && !hitSpecs) {
      return false;
    }
  }
  return true;
}

function buildPaginatedResponse(
  items: Product[],
  safePage: number,
  limit: number,
  totalItems: number,
  totalPages: number,
  manifest: ProductsManifest,
  availableBrands: string[],
  loadedChunks: string[],
  chunkCacheHits: string[],
  chunkCacheMisses: string[]
): PaginatedProductsResponse {
  const { chunkCache, pageCache } = getCaches();
  return {
    items,
    pagination: {
      page: safePage,
      limit,
      totalItems,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
    facets: {
      totalCatalog: manifest.totalProducts,
      categoryCounts: manifest.categoryCounts,
      availableBrands,
    },
    cache: {
      status: 'MISS',
      source: 'chunk-loader',
      loadedChunks,
      chunkCacheHits,
      chunkCacheMisses,
      cachedChunksInMemory: chunkCache.size,
      cachedPagesInMemory: pageCache.size + 1,
    },
  };
}

export async function queryProductsPage(
  rawQuery: ProductPageQuery
): Promise<PaginatedProductsResponse> {
  const query: ProductPageQuery = {
    ...rawQuery,
    page: Math.max(1, rawQuery.page),
    limit: Math.min(48, Math.max(1, rawQuery.limit)),
  };

  const { chunkCache, pageCache } = getCaches();
  const cacheKey = normalizeQueryKey(query);
  const cachedPage = pageCache.get(cacheKey);
  if (cachedPage) {
    return {
      ...cachedPage,
      cache: {
        ...cachedPage.cache,
        status: 'HIT',
        source: 'page-memory-cache',
        cachedChunksInMemory: chunkCache.size,
        cachedPagesInMemory: pageCache.size,
      },
    };
  }

  const manifest = await getManifest();
  const isUnfilteredFeatured =
    query.category === 'All' &&
    query.buyingFormat === 'All' &&
    !query.isDeal &&
    query.conditions.length === 0 &&
    query.brands.length === 0 &&
    !query.q.trim() &&
    query.sortBy === 'featured';

  const loadedChunks: string[] = [];
  const chunkCacheHits: string[] = [];
  const chunkCacheMisses: string[] = [];

  if (isUnfilteredFeatured) {
    const totalItems = manifest.totalProducts;
    const totalPages = Math.max(1, Math.ceil(totalItems / query.limit));
    const safePage = Math.min(query.page, totalPages);
    const start = (safePage - 1) * query.limit;
    const end = start + query.limit;

    // Only load the chunk file(s) intersecting [start, end)
    const overlappingChunks = manifest.chunks.filter(
      (chunk) => chunk.endIndex >= start && chunk.startIndex < end
    );

    const sliced: Product[] = [];
    for (const chunkMeta of overlappingChunks) {
      const { items: chunkItems, hit } = await getChunk(chunkMeta.file);
      loadedChunks.push(chunkMeta.file);
      if (hit) chunkCacheHits.push(chunkMeta.file);
      else chunkCacheMisses.push(chunkMeta.file);

      const localStart = Math.max(0, start - chunkMeta.startIndex);
      const localEnd = Math.min(chunkItems.length, end - chunkMeta.startIndex);
      sliced.push(...chunkItems.slice(localStart, localEnd));
    }

    const response = buildPaginatedResponse(
      sliced,
      safePage,
      query.limit,
      totalItems,
      totalPages,
      manifest,
      manifest.brands,
      loadedChunks,
      chunkCacheHits,
      chunkCacheMisses
    );
    pageCache.set(cacheKey, response);
    return response;
  }

  // Filtered / sorted path: skip chunks ruled out by manifest category/brand index
  const candidateChunks = manifest.chunks.filter((chunk) => {
    if (query.category !== 'All' && !chunk.categories.includes(query.category)) {
      return false;
    }
    if (
      query.brands.length > 0 &&
      !query.brands.some((brand) => chunk.brands.includes(brand))
    ) {
      return false;
    }
    return true;
  });

  const matched: Product[] = [];
  for (const chunkMeta of candidateChunks) {
    const { items: chunkItems, hit } = await getChunk(chunkMeta.file);
    loadedChunks.push(chunkMeta.file);
    if (hit) chunkCacheHits.push(chunkMeta.file);
    else chunkCacheMisses.push(chunkMeta.file);

    for (const product of chunkItems) {
      if (matchesProduct(product, query)) {
        matched.push(product);
      }
    }
  }

  if (query.sortBy === 'price-asc') {
    matched.sort((a, b) => a.price - b.price);
  } else if (query.sortBy === 'price-desc') {
    matched.sort((a, b) => b.price - a.price);
  } else if (query.sortBy === 'ending-soon') {
    matched.sort((a, b) => (b.bids || 0) - (a.bids || 0));
  }

  const totalItems = matched.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / query.limit));
  const safePage = Math.min(query.page, totalPages);
  const start = (safePage - 1) * query.limit;
  const items = matched.slice(start, start + query.limit);

  const availableBrands =
    query.category === 'All'
      ? manifest.brands
      : Array.from(
          new Set(
            manifest.chunks
              .filter((c) => c.categories.includes(query.category))
              .flatMap((c) => c.brands)
          )
        ).sort();

  const response = buildPaginatedResponse(
    items,
    safePage,
    query.limit,
    totalItems,
    totalPages,
    manifest,
    availableBrands,
    loadedChunks,
    chunkCacheHits,
    chunkCacheMisses
  );

  pageCache.set(cacheKey, response);
  return response;
}
