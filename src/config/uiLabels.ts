/* Short labels used inside client components and drawn UI (aria-labels, the hero's live rows).
 * Kept apart from the dictionaries so these components don't need a dictionary passed down. */
import type { Locale } from "./i18n";

const LABELS = {
  en: { prev: "Previous", next: "Next", closeMenu: "Close menu", testimonials: "Testimonials", toDark: "Switch to dark mode", toLight: "Switch to light mode", synced: "Synced", syncing: "Syncing", store: "Store", web: "Web", mobile: "Mobile", nov: "Nov", dec: "Dec", jan: "Jan" },
  fr: { prev: "Précédent", next: "Suivant", closeMenu: "Fermer le menu", testimonials: "Témoignages", toDark: "Passer en mode sombre", toLight: "Passer en mode clair", synced: "Synchronisée", syncing: "Synchro…", store: "Magasin", web: "Web", mobile: "Mobile", nov: "nov.", dec: "déc.", jan: "janv." },
  ar: { prev: "السابق", next: "التالي", closeMenu: "إغلاق القائمة", testimonials: "آراء العملاء", toDark: "التبديل إلى الوضع الداكن", toLight: "التبديل إلى الوضع الفاتح", synced: "تمت المزامنة", syncing: "جارٍ المزامنة", store: "المتجر", web: "الويب", mobile: "الجوال", nov: "نوفمبر", dec: "ديسمبر", jan: "يناير" },
  ur: { prev: "پچھلا", next: "اگلا", closeMenu: "مینو بند کریں", testimonials: "کسٹمرز کی آراء", toDark: "ڈارک موڈ پر جائیں", toLight: "لائٹ موڈ پر جائیں", synced: "سنک شدہ", syncing: "سنک جاری", store: "اسٹور", web: "ویب", mobile: "موبائل", nov: "نومبر", dec: "دسمبر", jan: "جنوری" },
} as const;

export type UiLabels = Record<keyof (typeof LABELS)["en"], string>;

export function uiLabels(lang: string): UiLabels {
  return LABELS[lang as Locale] ?? LABELS.en;
}
