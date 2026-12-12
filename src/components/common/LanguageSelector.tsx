"use client";
import { useParams, usePathname, useRouter } from "next/navigation";
import { i18n, type Locale } from "@/config/i18n";

const names: Record<Locale, string> = { en: "English", fr: "Français", ar: "العربية" };

/** Language switcher (footer and navbar): sets the locale cookie, swaps the first path segment. */
export default function LanguageSelector({ label, className = "" }: { label: string; className?: string }) {
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const currentLang = (params.lang as Locale) || i18n.defaultLocale;

  const handleLanguageChange = (lang: Locale) => {
    if (lang === currentLang) return;
    document.cookie = `locale=${lang}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    const newPathname = pathname.replace(`/${currentLang}`, `/${lang}`) || `/${lang}`;
    router.push(newPathname);
  };

  return (
    <label className={`cy-lang ${className}`.trim()}>
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" /><path d="M1.5 8h13M8 1.5c2 2 2 11 0 13M8 1.5c-2 2-2 11 0 13" />
      </svg>
      <span className="sr-only">{label}</span>
      <select value={currentLang} onChange={(e) => handleLanguageChange(e.target.value as Locale)} aria-label={label}>
        {i18n.locales.map((l) => (
          <option key={l} value={l}>{names[l]}</option>
        ))}
      </select>
    </label>
  );
}
