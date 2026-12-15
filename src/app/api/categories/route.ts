import { NextResponse } from 'next/server';
import { getCategoriesCached } from '@/lib/catalog-cache';

export const dynamic = 'force-dynamic';

export async function GET() {
  const payload = await getCategoriesCached();

  return NextResponse.json(payload, {
    headers: {
      'X-Cache': payload.cache.status,
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
    },
  });
}
