"use client";

import { useState } from "react";
import type { Work } from "@/lib/types";
import WorkCard from "./WorkCard";
import WorkModal from "./WorkModal";

export default function WorksGallery({
  works,
  columns = "three",
}: {
  works: Work[];
  columns?: "three" | "auto";
}) {
  const [active, setActive] = useState<Work | null>(null);

  const gridClass =
    columns === "three"
      ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <>
      <div className={gridClass}>
        {works.map((work, i) => (
          <WorkCard
            key={work.slug}
            work={work}
            priority={i < 3}
            onClick={() => setActive(work)}
          />
        ))}
      </div>
      <WorkModal work={active} onClose={() => setActive(null)} />
    </>
  );
}
