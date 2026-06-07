import { getTranslations, setRequestLocale } from "next-intl/server";
import WorksGallery from "@/components/WorksGallery";
import { getWorks } from "@/lib/works";

export default async function WorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("works");
  // Default order: created_at (newest first). Sort/filter UI can be layered
  // on later — getWorks already accepts { sort, category }.
  const works = await getWorks({ sort: "created_at" });

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        <span className="mr-3 inline-block h-7 w-1 translate-y-0.5 bg-accent align-middle" />
        {t("listTitle")}
      </h1>

      <div className="mt-12">
        {works.length > 0 ? (
          <WorksGallery works={works} columns="three" />
        ) : (
          <p className="text-muted">{t("empty")}</p>
        )}
      </div>
    </div>
  );
}
