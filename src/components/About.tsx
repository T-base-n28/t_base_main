import { getTranslations } from "next-intl/server";

export default async function About() {
  const t = await getTranslations("about");

  return (
    <section id="about" className="scroll-mt-20 border-t border-border/60 py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          <span className="mr-3 inline-block h-6 w-1 translate-y-0.5 bg-accent align-middle" />
          {t("heading")}
        </h2>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground/80">
          <p>{t("body1")}</p>
          <p>{t("body2")}</p>
          <p className="whitespace-pre-line">{t("body3")}</p>
        </div>
      </div>
    </section>
  );
}
