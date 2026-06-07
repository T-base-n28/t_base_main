"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const labels: Record<string, string> = { ja: "JP", en: "EN" };

  return (
    <div className="flex items-center gap-1 text-sm">
      {routing.locales.map((loc, i) => (
        <span key={loc} className="flex items-center gap-1">
          {i > 0 && <span className="text-border">/</span>}
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: loc })}
            aria-current={locale === loc ? "true" : undefined}
            className={cn(
              "transition-colors hover:text-foreground",
              locale === loc ? "text-foreground font-medium" : "text-muted",
            )}
          >
            {labels[loc]}
          </button>
        </span>
      ))}
    </div>
  );
}
