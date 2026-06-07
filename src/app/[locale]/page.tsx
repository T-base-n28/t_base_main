import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ContactSection from "@/components/ContactSection";
import { getFeaturedWorks } from "@/lib/works";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("works");
  const featured = await getFeaturedWorks(3);

  return (
    <>
      <Hero featured={featured} />

      <About />

      {/* View-all CTA */}
      <section className="flex justify-center pb-4">
        <Link
          href="/works"
          className="rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          {t("viewAll")} →
        </Link>
      </section>

      <ContactSection />
    </>
  );
}
