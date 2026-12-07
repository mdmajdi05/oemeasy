import { permanentRedirect } from 'next/navigation';

/** Redirect /product base path permanently to the canonical /products catalog. */
export default function ProductIndexRedirect() {
  permanentRedirect('/products');
}

