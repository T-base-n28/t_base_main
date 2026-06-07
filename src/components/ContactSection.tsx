import { getTranslations } from "next-intl/server";
import ContactForm from "./ContactForm";

export default async function ContactSection() {
  const t = await getTranslations("contact");

  return (
    <section id="contact" className="scroll-mt-20 border-t border-border/60 py-20">
      <div className="mx-auto grid max-w-5xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            <span className="mr-3 inline-block h-6 w-1 translate-y-0.5 bg-accent align-middle" />
            {t("heading")}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-foreground/80">
            {t("body")}
          </p>
          <a
            href={`mailto:${t("email")}`}
            className="mt-6 inline-block text-sm text-accent transition-opacity hover:opacity-80"
          >
            {t("email")}
          </a>
        </div>
        <div className="relative">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
