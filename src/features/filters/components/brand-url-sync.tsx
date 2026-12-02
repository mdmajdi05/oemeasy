'use client';

import React, { Suspense, useEffect, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useFilterStore } from '@/store';

function arraysMatch(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  return a.every((val, idx) => val === b[idx]);
}

function BrandUrlSyncInner() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { brands, setBrands, setSearchQuery } = useFilterStore();

  const brandParam = searchParams.get('brand') ?? '';
  const queryParam = searchParams.get('q') ?? '';
  const prevBrandParamRef = useRef<string | null>(null);
  const prevQueryParamRef = useRef<string | null>(null);
  const prevBrandsRef = useRef<string[] | null>(null);

  // 0. Sync ?q= URL search param -> Zustand searchQuery when URL query changes
  useEffect(() => {
    if (prevQueryParamRef.current === queryParam) return;
    prevQueryParamRef.current = queryParam;

    if (queryParam) {
      setSearchQuery(queryParam);
    }
  }, [queryParam, setSearchQuery]);

  // 1. Sync URL -> Zustand Store when ?brand= changes or page loads
  useEffect(() => {
    if (prevBrandParamRef.current === brandParam) return;
    prevBrandParamRef.current = brandParam;

    const parsed = brandParam
      ? brandParam
          .split(',')
          .map((b) => b.trim())
          .filter(Boolean)
      : [];

    prevBrandsRef.current = parsed;
    setBrands(parsed);
  }, [brandParam, setBrands]);

  // 2. Sync Zustand Store -> URL when user toggles brand checkboxes or clears filters
  useEffect(() => {
    if (prevBrandsRef.current === null) {
      prevBrandsRef.current = brands;
      return;
    }

    if (arraysMatch(prevBrandsRef.current, brands)) return;
    prevBrandsRef.current = brands;

    const nextParam = brands.join(',');
    if (nextParam === (prevBrandParamRef.current ?? '')) return;

    prevBrandParamRef.current = nextParam;

    const params = new URLSearchParams(searchParams.toString());
    if (nextParam) {
      params.set('brand', nextParam);
    } else {
      params.delete('brand');
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [brands, pathname, router, searchParams]);

  return null;
}

/** Keeps ?brand= URL query parameter in sync with the OEM Brand checkboxes. */
export function BrandUrlSync() {
  return (
    <Suspense fallback={null}>
      <BrandUrlSyncInner />
    </Suspense>
  );
}
