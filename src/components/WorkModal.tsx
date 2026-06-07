"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import {
  localizedDescription,
  localizedTitle,
  type Work,
} from "@/lib/types";

export default function WorkModal({
  work,
  onClose,
}: {
  work: Work | null;
  onClose: () => void;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("modal");

  return (
    <Dialog.Root open={!!work} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {work && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                onClick={onClose}
              >
              <motion.div
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl"
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-background">
                  <Image
                    src={work.thumbnail}
                    alt={localizedTitle(work, locale)}
                    fill
                    sizes="(max-width: 768px) 92vw, 42rem"
                    className="object-cover"
                  />
                </div>

                <div className="space-y-5 p-6 sm:p-8">
                  <div>
                    <Dialog.Title className="text-xl font-bold sm:text-2xl">
                      {localizedTitle(work, locale)}
                    </Dialog.Title>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                      <span>
                        {t("category")}: {work.category}
                      </span>
                      <span>
                        {t("year")}: {work.year}
                      </span>
                    </div>
                    {work.url && (
                      <a
                        href={work.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent transition-opacity hover:opacity-80"
                      >
                        {t("visit")} →
                      </a>
                    )}
                  </div>

                  <Dialog.Description className="text-sm leading-relaxed text-foreground/90">
                    {localizedDescription(work, locale)}
                  </Dialog.Description>

                  {work.tech_tags.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs uppercase tracking-wide text-muted">
                        {t("tech")}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {work.tech_tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Dialog.Close
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-foreground backdrop-blur transition-colors hover:bg-black/70"
                  aria-label={t("close")}
                >
                  ✕
                </Dialog.Close>
              </motion.div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
