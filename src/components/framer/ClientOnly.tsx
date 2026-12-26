"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import { useParams } from "next/navigation";
import { setArtLang } from "./vendor/art-i18n.js";

const noop = () => () => {};

/**
 * Renders children only in the browser. The vendored Framer animations compute
 * SVG geometry with Math.sin/cos, whose last digits differ between Node and the
 * browser, so server HTML would never hydrate cleanly.
 */
export default function ClientOnly({ children }: { children: ReactNode }) {
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  // set before the children render, so the text inside the animations is in the page's language
  const { lang } = useParams<{ lang: string }>();
  setArtLang(lang);
  return isClient ? <>{children}</> : null;
}
