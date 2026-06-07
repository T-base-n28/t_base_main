import type { Locale } from "@/i18n/routing";

export type Work = {
  slug: string;
  category: string;
  year: number;
  url: string | null;
  featured: boolean;
  thumbnail: string;
  title_ja: string;
  title_en: string;
  description_ja: string;
  description_en: string;
  tech_tags: string[];
  sort_order: number | null;
  created_at: string;
};

/** Pick the title/description for the active locale. */
export function localizedTitle(work: Work, locale: Locale): string {
  return locale === "en" ? work.title_en : work.title_ja;
}

export function localizedDescription(work: Work, locale: Locale): string {
  return locale === "en" ? work.description_en : work.description_ja;
}
