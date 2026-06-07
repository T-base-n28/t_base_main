"use client";

import { motion } from "motion/react";
import { useLocale } from "next-intl";
import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import { localizedTitle, type Work } from "@/lib/types";

export default function WorkCard({
  work,
  onClick,
  priority = false,
}: {
  work: Work;
  onClick: () => void;
  priority?: boolean;
}) {
  const locale = useLocale() as Locale;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex w-full flex-col text-left"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface">
        <Image
          src={work.thumbnail}
          alt={localizedTitle(work, locale)}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-medium leading-snug transition-colors group-hover:text-accent">
          {localizedTitle(work, locale)}
        </h3>
        <span className="shrink-0 text-xs text-muted">{work.year}</span>
      </div>
      <p className="mt-1 text-xs text-muted">{work.category}</p>
    </motion.button>
  );
}
