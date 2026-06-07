import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "./LocaleSwitcher";

export default async function Header() {
  const t = await getTranslations("nav");

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-foreground"
        >
          T<span className="text-accent">-</span>base
        </Link>

        <nav className="flex items-center gap-5 sm:gap-7">
          <Link
            href="/works"
            className="hidden text-sm text-muted transition-colors hover:text-foreground sm:inline"
          >
            {t("works")}
          </Link>
          <Link
            href="/#about"
            className="hidden text-sm text-muted transition-colors hover:text-foreground sm:inline"
          >
            {t("about")}
          </Link>
          <Link
            href="/#contact"
            className="hidden text-sm text-muted transition-colors hover:text-foreground sm:inline"
          >
            {t("contact")}
          </Link>
          <LocaleSwitcher />
        </nav>
      </div>
    </header>
  );
}
