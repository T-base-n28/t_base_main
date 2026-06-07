import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>{t("copyright")}</p>
        <Link
          href="/"
          className="transition-colors hover:text-foreground"
        >
          {t("backToTop")} ↑
        </Link>
      </div>
    </footer>
  );
}
