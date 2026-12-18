import "server-only";
import type { Locale } from "@/config/i18n";

const dictionaries = {
  en: () => import("@/data/dictionaries/en.json").then((module) => module.default),
  fr: () => import("@/data/dictionaries/fr.json").then((module) => module.default),
  ar: () => import("@/data/dictionaries/ar.json").then((module) => module.default),
  ur: () => import("@/data/dictionaries/ur.json").then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => dictionaries[locale]();

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
