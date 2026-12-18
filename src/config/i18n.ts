export const i18n = {
  defaultLocale: "en",
  locales: ["en", "fr", "ar", "ur"],
  langDirection: {
    en: "ltr",
    fr: "ltr",
    ar: "rtl",
    ur: "rtl",
  },
} as const;

export type Locale = (typeof i18n)["locales"][number];
