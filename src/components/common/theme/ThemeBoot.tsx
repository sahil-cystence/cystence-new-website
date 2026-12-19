"use client";
import { useEffect, useState } from "react";

let hydrated = false;

/*
 * Inline theme boot script that sets the saved dark class before first paint.
 * It is rendered for the server HTML and the first hydration only: there React reuses the
 * server's <script> node. When the [lang] root layout re-renders on the client (switching
 * language), React would create a new <script>, which never runs and makes React warn
 * ("Encountered a script tag..."), so later mounts render nothing. The dark class is put
 * back after a language switch by darkmode.js instead.
 */
export default function ThemeBoot({ code }: { code: string }) {
  const [first] = useState(() => !hydrated);
  useEffect(() => { hydrated = true; }, []);
  return first ? <script dangerouslySetInnerHTML={{ __html: code }} suppressHydrationWarning /> : null;
}
