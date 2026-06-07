import { supabase } from "./supabase";
import { sampleWorks } from "./sample-works";
import type { Work } from "./types";

export type WorksSort = "created_at" | "year";

export type WorksQuery = {
  /** Default sort is by registration date (created_at), newest first. */
  sort?: WorksSort;
  /** Optional category filter (designed for the future filter UI). */
  category?: string;
};

const TABLE = "works";

function sortWorks(works: Work[], sort: WorksSort): Work[] {
  const copy = [...works];
  if (sort === "year") {
    copy.sort((a, b) => b.year - a.year);
  } else {
    copy.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
  }
  return copy;
}

/**
 * Fetch all works. The argument shape supports sort + filter so the
 * planned list-page UI can be added without changing the data layer.
 * Falls back to sample data when Supabase is not configured.
 */
export async function getWorks({
  sort = "created_at",
  category,
}: WorksQuery = {}): Promise<Work[]> {
  if (!supabase) {
    let data = sortWorks(sampleWorks, sort);
    if (category) data = data.filter((w) => w.category === category);
    return data;
  }

  let query = supabase.from(TABLE).select("*");
  query =
    sort === "year"
      ? query.order("year", { ascending: false })
      : query.order("created_at", { ascending: false });
  if (category) query = query.eq("category", category);

  const { data, error } = await query;
  if (error) {
    console.error("Failed to fetch works:", error.message);
    return [];
  }
  return (data as Work[]) ?? [];
}

/** Featured works for the top page (max 3). */
export async function getFeaturedWorks(limit = 3): Promise<Work[]> {
  if (!supabase) {
    return sortWorks(
      sampleWorks.filter((w) => w.featured),
      "created_at",
    ).slice(0, limit);
  }

  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .eq("featured", true)
    .order("sort_order", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) {
    console.error("Failed to fetch featured works:", error.message);
    return [];
  }
  return (data as Work[]) ?? [];
}

/** Distinct categories, for the future filter UI. */
export async function getCategories(): Promise<string[]> {
  const works = await getWorks();
  return Array.from(new Set(works.map((w) => w.category)));
}
