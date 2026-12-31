"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { useParams, usePathname } from "next/navigation";
import { i18n, type Locale } from "@/config/i18n";

const languages: Record<Locale, { name: string; flag: string }> = {
  en: { name: "English", flag: "/flags/gb.svg" },
  fr: { name: "Français", flag: "/flags/fr.svg" },
  ar: { name: "Arabic", flag: "/flags/sa.svg" },
  ur: { name: "Urdu", flag: "/flags/pk.svg" },
};
/* Languages offered in the menu. French is left out: the /fr pages still exist and work, they are just not listed. */
const MENU: Locale[] = i18n.locales.filter((l) => l !== "fr");

/**
 * Language switcher (navbar and phone menu): sets the locale cookie, swaps the first path segment.
 * Names are written in English letters and all align left; flags sit in a column on the right.
 * The menu opens centred under the button (in the phone menu: as wide as the button).
 * The menu renders in a portal with fixed positioning: the Framer navbar wrappers clip overflow,
 * so an absolutely positioned menu inside them would be cut off.
 */
export default function LanguageSelector({ label, className = "" }: { label: string; className?: string }) {
  const params = useParams();
  const pathname = usePathname();
  const currentLang = (params.lang as Locale) || i18n.defaultLocale;
  const [pos, setPos] = useState<CSSProperties | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const open = pos !== null;

  const toggle = () => {
    if (open) return setPos(null);
    const r = btnRef.current!.getBoundingClientRect();
    if (className.includes("cy-lang-full")) {
      // phone menu: the list is exactly as wide as the switcher pill; it opens upward when there is no room below
      const p = btnRef.current!.parentElement!.getBoundingClientRect();
      const h = MENU.length * 40 + 12;
      const below = window.innerHeight - r.bottom - 8 >= h;
      return setPos(below
        ? { top: p.bottom + 8, left: p.left, width: p.width }
        : { bottom: window.innerHeight - p.top + 8, left: p.left, width: p.width });
    }
    // centre the menu under the button, kept 8px inside the viewport (the menu is ~220px wide)
    const half = 110;
    const center = Math.min(Math.max(r.left + r.width / 2, 8 + half), window.innerWidth - 8 - half);
    setPos({ top: r.bottom + 8, left: center, transform: "translateX(-50%)", minWidth: Math.max(170, r.width) });
  };

  useEffect(() => {
    if (!open) return;
    const close = () => setPos(null);
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!btnRef.current?.contains(t) && !menuRef.current?.contains(t)) close();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close);
    };
  }, [open]);

  const handleLanguageChange = (lang: Locale) => {
    setPos(null);
    if (lang === currentLang) return;
    document.cookie = `locale=${lang}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    const newPathname = pathname.replace(`/${currentLang}`, `/${lang}`) || `/${lang}`;
    // a normal page load, not router.push: every word on the page changes, and the client-side swap left the old
    // language on screen for several seconds with no sign that anything was happening
    window.location.assign(newPathname + window.location.search + window.location.hash);
  };

  const current = languages[currentLang];

  return (
    <div dir="ltr" className={`cy-lang cy-keep ${className}`.trim()}>
      <button ref={btnRef} type="button" className="cy-lang-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={toggle}>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" /><path d="M1.5 8h13M8 1.5c2 2 2 11 0 13M8 1.5c-2 2-2 11 0 13" />
        </svg>
        <span>{current.name}</span>
        <img className="cy-lang-flag" src={current.flag} alt="" width={20} height={14} />
      </button>
      {open && createPortal(
        <ul ref={menuRef} dir="ltr" className="cy-lang-menu cy-keep" role="listbox" aria-label={label} style={pos}>
          {MENU.map((l) => (
            <li key={l} role="option" aria-selected={l === currentLang}>
              <button type="button" onClick={() => handleLanguageChange(l)}>
                <span className="cy-lang-name">{languages[l].name}</span>
                <img className="cy-lang-flag" src={languages[l].flag} alt="" width={20} height={14} />
              </button>
            </li>
          ))}
        </ul>,
        document.body,
      )}
    </div>
  );
}
