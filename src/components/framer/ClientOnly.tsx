"use client";
import { useSyncExternalStore, type ReactNode } from "react";

const noop = () => () => {};

/**
 * Renders children only in the browser. The vendored Framer animations compute
 * SVG geometry with Math.sin/cos, whose last digits differ between Node and the
 * browser, so server HTML would never hydrate cleanly.
 */
export default function ClientOnly({ children }: { children: ReactNode }) {
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  return isClient ? <>{children}</> : null;
}
