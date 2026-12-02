import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

/** Returns `false` on SSR & initial hydration pass, then `true` on the client without effect-based setState. */
export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/** Deterministic USD fallback formatter matching server render before client currency store hydrates. */
export function formatUsdFallback(usdAmount: number): string {
  return (
    '$' +
    Number(usdAmount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
