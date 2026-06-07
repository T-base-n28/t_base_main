import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ja", "en"],
  defaultLocale: "ja",
  // ブラウザの言語設定に関わらず、常に日本語を既定にする
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
