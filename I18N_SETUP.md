# i18n Setup

Custom Next.js App Router i18n. No library (no next-intl / i18next). Locale in URL (`/[lang]/...`), JSON dictionaries loaded server-side.

Locales: `en` (default), `fr`, `ar` (RTL), `ur` (RTL).

Deps used: `negotiator`, `@formatjs/intl-localematcher`.

## File map

| File | Role |
|------|------|
| `src/config/i18n.ts` | Locale list, default, direction |
| `src/data/dictionaries/{en,fr,ar,ur}.json` | Translation strings |
| `src/data/blog/i18n/{fr,ar,ur}.json` | Blog translations, same block order as `posts.ts` / `topics.ts`; merged by `src/data/blog/localize.ts` |
| `src/config/uiLabels.ts` | Short labels for client components |
| `src/components/framer/vendor/art-i18n.js` | Text inside the vendored animations |
| `src/utils/getDictionary.ts` | Server-only dictionary loader |
| `src/proxy.ts` | Locale detect + redirect (Next 16 middleware) |
| `src/app/[lang]/layout.tsx` | Validate locale, set `<html lang dir>` |
| `src/components/common/LanguageSelector.tsx` | Switcher UI, sets cookie |
| `src/lib/seo.ts` | hreflang alternates + per-locale metadata |
| `src/lib/axios.ts` | Send `Accept-Language` to backend |
| `next.config.ts` | Locale-aware redirects/rewrites |

## 1. Config — `src/config/i18n.ts`

```ts
export const i18n = {
  defaultLocale: 'en',
  locales: ['en', 'fr', 'ar'],
  langDirection: {
    en: 'ltr',
    fr: 'ltr',
    ar: 'rtl'
  }
} as const

export type Locale = (typeof i18n)['locales'][number]
```

## 2. Dictionary loader — `src/utils/getDictionary.ts`

```ts
import 'server-only'
import type { Locale } from '@/config/i18n'

const dictionaries = {
  en: () => import('@/data/dictionaries/en.json').then(module => module.default),
  fr: () => import('@/data/dictionaries/fr.json').then(module => module.default),
  ar: () => import('@/data/dictionaries/ar.json').then(module => module.default)
}

export const getDictionary = async (locale: Locale) => dictionaries[locale]()
```

Server-only. Client components get `dictionary` as prop.

## 3. Dictionary shape — `src/data/dictionaries/*.json`

Same keys in all 3 files.

```json
{
  "metadata": { "title": "", "description": "", "<page_key>": { "title": "", "description": "" } },
  "navigation": { "<key>": "" }
}
```

## 4. Locale detection — `src/proxy.ts`

Order: URL prefix, then `locale` cookie, then `Accept-Language`, then default.

```ts
import Negotiator from 'negotiator'
import { match } from '@formatjs/intl-localematcher'
import { i18n } from '@/config/i18n'

function getLocale(request: NextRequest): string {
    const cookieLocale = request.cookies.get("locale")?.value;
    if (cookieLocale && i18n.locales.includes(cookieLocale as any)) {
        return cookieLocale;
    }

    const headers: Record<string, string> = {}
    request.headers.forEach((value, key) => { headers[key] = value })

    // Crawlers send no Accept-Language (or "*"); match() throws RangeError on "*".
    try {
        const languages = new Negotiator({ headers }).languages().filter((l) => l && l !== "*")
        if (languages.length === 0) return i18n.defaultLocale
        return match(languages, i18n.locales, i18n.defaultLocale)
    } catch {
        return i18n.defaultLocale
    }
}
```

Prefix redirect + pass pathname header:

```ts
const pathnameHasLocale = i18n.locales.some(
    locale => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
)

const locale = pathnameHasLocale ? pathname.split('/')[1] : getLocale(request);

// route matching uses path without locale
const pathWithoutLocale = pathnameHasLocale
    ? pathname.replace(`/${locale}`, '') || '/'
    : pathname;

if (!pathnameHasLocale) {
    request.nextUrl.pathname = `/${locale}${pathname}`
    return NextResponse.redirect(request.nextUrl)
}

const requestHeaders = new Headers(request.headers);
requestHeaders.set('x-pathname', pathname);
return NextResponse.next({ request: { headers: requestHeaders } });
```

Every auth/guard redirect builds URL as `/${locale}${ROUTE}`.

Matcher (skip assets, api, sitemap, robots):

```ts
export const config = {
    matcher: [
        '/((?!_next|api|download/|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest|manifest.json|.*\\.(?:png|jpg|jpeg|svg|webp|gif|ico|exe)).*)',
    ],
}
```

## 5. Root layout — `src/app/[lang]/layout.tsx`

```tsx
export async function generateStaticParams() {
    return i18n.locales.map(lang => ({ lang }))
}

export default async function RootLayout({ children, modal, params }) {
    const { lang } = await params;

    if (!i18n.locales.includes(lang as Locale)) {
        notFound()
    }

    return (
        <html lang={lang} dir={i18n.langDirection[lang as Locale]}>
```

## 6. Page usage pattern

```tsx
export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <SomeView dictionary={dictionary} />;
}
```

Client component reads: `dictionary.navigation?.[key] || "Fallback"`.

RTL per-component (no global helper):

```tsx
const dir = lang === "ar" ? "rtl" : "ltr";
```

## 7. Language switcher — `LanguageSelector.tsx`

Sets cookie, swaps first path segment, pushes route.

```tsx
const currentLang = (params.lang as Locale) || i18n.defaultLocale;

const handleLanguageChange = (lang: Locale) => {
    if (lang === currentLang) return;

    document.cookie = `locale=${lang}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;

    const newPathname = pathname.replace(`/${currentLang}`, `/${lang}`) || `/${lang}`;
    router.push(newPathname);
};
```

Flag per locale: `flagMap: Record<Locale, any> = { en, fr, ar }` — add entry when adding locale.

## 8. SEO — `src/lib/seo.ts`

hreflang + canonical:

```ts
export function buildAlternates(lang: string, path: string = ""): Metadata["alternates"] {
  return {
    canonical: `/${lang}${path}`,
    languages: {
      ...Object.fromEntries(i18n.locales.map((l) => [l, `/${l}${path}`])),
      "x-default": `/${i18n.defaultLocale}${path}`,
    },
  };
}
```

Per-locale title/description from `dictionary.metadata.<key>`, fallback English:

```ts
export async function getPageSeo(lang: string, key: string, fallback: { title: string; description: string }) {
  const dictionary = (await getDictionary(lang as Locale)) as {
    metadata?: Record<string, { title?: string; description?: string } | undefined>;
  };
  const entry = dictionary?.metadata?.[key];
  return {
    title: entry?.title || fallback.title,
    description: entry?.description || fallback.description,
  };
}
```

Sitemap: `src/lib/sitemap/config.ts` → `export const LOCALES = i18n.locales;` One `<url>` per locale with hreflang set.

## 9. Backend locale — `src/lib/axios.ts`

Locale read from `x-pathname` header (set by proxy), sent to API.

```ts
async function getLocale(): Promise<string> {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "/";
  const locale = pathname.split("/")[1];
  const supportedLocales = ['en', 'fr', 'ar'];   // hardcoded

  if (locale && supportedLocales.includes(locale)) return locale;
  return "en";
}

// request interceptor
config.headers["Accept-Language"] = await getLocale();
```

## 10. `next.config.ts`

Locale hardcoded in regex — update when adding locale.

```ts
redirects: async () => [
  { source: "/", destination: "/en", permanent: true, locale: false },
],
rewrites: async () => ({
  beforeFiles: [
    { source: "/:lang(en|fr|ar)/downloads/:platform(windows|mac)/:path+", destination: "/downloads/:platform/:path+" },
    { source: "/:lang(en|fr|ar)/sitemap.xml", destination: "/sitemap.xml" },
    { source: "/:lang(en|fr|ar)/robots.txt", destination: "/robots.txt" },
  ],
  afterFiles: [],
  fallback: [],
}),
```

## Add new locale checklist

1. `src/config/i18n.ts` — add to `locales` + `langDirection`.
2. `src/data/dictionaries/<code>.json` — new file, same keys.
3. `src/utils/getDictionary.ts` — add loader entry.
4. `LanguageSelector.tsx` — add `flagMap` entry + flag image.
5. `src/lib/axios.ts` — add to `supportedLocales`.
6. `next.config.ts` — add to `(en|fr|ar)` regexes (3 places + headers source).
7. `src/proxy.ts` — add to login regex `/^\/(en|fr|ar)?\/?login\/?$/`.

## Gotchas

- No type check on dictionary keys. Typed `any` in components. Missing key = fallback string or undefined.
- Locale list hardcoded in 4 spots outside config (axios, next.config, proxy regex, LanguageSelector flagMap). Drift risk.
- RTL handled per component, not via shared hook.
- Dictionaries server-only. Client needs prop drilling.
