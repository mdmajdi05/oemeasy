import { permanentRedirect } from 'next/navigation';

/** Redirect legacy /categories route permanently to the single canonical /category hub. */
export default function LegacyCategoriesRedirect() {
  permanentRedirect('/category');
}
