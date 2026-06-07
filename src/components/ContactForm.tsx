"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { sendContact, type ContactState } from "@/app/actions/contact";

const initial: ContactState = { status: "idle" };

export default function ContactForm() {
  const t = useTranslations("contact");
  const [state, formAction, pending] = useActionState(sendContact, initial);

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

  return (
    <form action={formAction} className="space-y-4">
      {/* Honeypot field, visually hidden from users */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
          {t("name")}
        </label>
        <input id="name" name="name" type="text" required className={inputClass} />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-muted">
          {t("emailField")}
        </label>
        <input id="email" name="email" type="email" required className={inputClass} />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
          {t("message")}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={`${inputClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="diagonal-band w-full rounded-lg px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {pending ? t("sending") : t("submit")}
      </button>

      {state.status === "success" && (
        <p className="text-sm text-accent" role="status">
          {t("success")}
        </p>
      )}
      {state.status === "error" && (
        <p className="text-sm text-accent" role="alert">
          {t("error")}
        </p>
      )}
      {state.status === "invalid" && (
        <p className="text-sm text-accent" role="alert">
          {t("validation")}
        </p>
      )}
    </form>
  );
}
