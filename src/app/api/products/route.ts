import { NextRequest, NextResponse } from 'next/server';
import { queryProductsPage } from '@/lib/catalog-cache';
import type { BuyingFormat, Category, Condition, SortOption } from '@/types';

export const dynamic = 'force-dynamic';

function parseCsvList<T extends string>(raw: string | null): T[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean) as T[];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const page = Number.parseInt(searchParams.get('page') || '1', 10) || 1;
  const limit = Number.parseInt(searchParams.get('limit') || '6', 10) || 6;
  const category = (searchParams.get('category') || 'All') as Category | 'All';
  const buyingFormat = (searchParams.get('buyingFormat') || 'All') as BuyingFormat | 'All';
  const conditions = parseCsvList<Condition>(searchParams.get('conditions'));
  const brands = parseCsvList<string>(searchParams.get('brands'));
  const isDeal = searchParams.get('isDeal') === 'true';
  const q = searchParams.get('q') || '';
  const sortBy = (searchParams.get('sortBy') || 'featured') as SortOption;

  const payload = await queryProductsPage({
    page,
    limit,
    category,
    buyingFormat,
    conditions,
    brands,
    isDeal,
    q,
    sortBy,
  });

  return NextResponse.json(payload, {
    headers: {
      'X-Cache': payload.cache.status,
      'X-Loaded-Chunks': payload.cache.loadedChunks.join(', ') || 'none',
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
    },
  });
}
