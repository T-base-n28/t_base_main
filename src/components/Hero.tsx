import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Work } from "@/lib/types";
import WorksGallery from "./WorksGallery";

export default async function Hero({ featured }: { featured: Work[] }) {
  const t = await getTranslations("hero");

  return (
    <section className="relative overflow-hidden">
      {/* Red diagonal geometry band: lower-left to upper-right */}
      <div
        aria-hidden="true"
        className="diagonal-band pointer-events-none absolute -right-1/4 top-0 h-[140%] w-[70%] -translate-y-10 rotate-12 opacity-25 blur-[2px]"
        style={{ clipPath: "polygon(35% 0, 100% 0, 65% 100%, 0 100%)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pt-28">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            {t("role")}
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            {t("heading")}
          </h1>
          <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-relaxed text-foreground/80 sm:text-lg">
            {t("lead")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/works"
              className="diagonal-band rounded-lg px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              {t("ctaWorks")}
            </Link>
            <Link
              href="/#contact"
              className="rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {t("ctaContact")}
            </Link>
          </div>
        </div>

        {featured.length > 0 && (
          <div className="mt-16">
            <WorksGallery works={featured} columns="three" />
          </div>
        )}
      </div>
    </section>
  );
}
