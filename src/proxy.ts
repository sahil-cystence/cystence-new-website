import { NextResponse, type NextRequest } from "next/server";
import Negotiator from "negotiator";
import { match } from "@formatjs/intl-localematcher";
import { i18n } from "@/config/i18n";

// Order: URL prefix, then `locale` cookie, then Accept-Language, then default.
function getLocale(request: NextRequest): string {
  const cookieLocale = request.cookies.get("locale")?.value;
  if (cookieLocale && (i18n.locales as readonly string[]).includes(cookieLocale)) {
    return cookieLocale;
  }

  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });

  // Crawlers send no Accept-Language (or "*"); match() throws RangeError on "*".
  try {
    const languages = new Negotiator({ headers }).languages().filter((l) => l && l !== "*");
    if (languages.length === 0) return i18n.defaultLocale;
    return match(languages, i18n.locales, i18n.defaultLocale);
  } catch {
    return i18n.defaultLocale;
  }
}

const COOKIE_OPTIONS = { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" } as const;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathLocale = i18n.locales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (!pathLocale) {
    const locale = getLocale(request);
    request.nextUrl.pathname = `/${locale}${pathname}`;
    return NextResponse.redirect(request.nextUrl);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  // Remember the language of the page being opened, so a later URL without a locale (/, /about) keeps it.
  // Only real page loads count: prefetches of other-language pages must not change the choice.
  if (request.headers.get("sec-fetch-dest") === "document" && request.cookies.get("locale")?.value !== pathLocale) {
    response.cookies.set("locale", pathLocale, COOKIE_OPTIONS);
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!_next|api|framer/|fonts/|icons/|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest|manifest.json|.*\\.(?:png|jpg|jpeg|svg|webp|gif|ico|woff2?|exe)).*)",
  ],
};
