"use client";

import { useEffect, useState } from "react";

/**
 * Hook to detect when hydration is complete.
 * Returns false on server and during initial client render,
 * then true after useEffect runs (when hydration is complete).
 * 
 * Use this to wrap components that interact with browser APIs
 * or have dynamic client-only content.
 */
export function useHydration() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  return isHydrated;
}

/**
 * Component that defers rendering of children until after hydration.
 * Prevents browser extension interference during hydration phase.
 */
export function HydrationBoundary({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const isHydrated = useHydration();

  if (!isHydrated) {
    return fallback ? <>{fallback}</> : null;
  }

  return <>{children}</>;
}
