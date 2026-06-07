import type { Work } from "./types";

/**
 * Fallback sample data, used when Supabase is not configured.
 * Mirrors the three sample projects in the spec (和菓子屋・歴史館・テーマパーク).
 * Each description embeds the 3 required points: target/problem, design intent, tech.
 * Once Supabase is connected, these rows live in the `works` table instead.
 */
export const sampleWorks: Work[] = [
  {
    slug: "wagashi-lp-sample",
    category: "landing-page",
    year: 2026,
    url: null,
    featured: true,
    thumbnail:
      "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=1200&q=80",
    title_ja: "和菓子屋 オンラインストア LP（サンプル）",
    title_en: "Wagashi Online Store LP (Sample)",
    description_ja:
      "老舗和菓子店の若年層向け新規顧客獲得を狙ったランディングページ。手土産選びに迷う層へ、季節の主力商品を一望できる導線を設計。余白と縦組みで上質さと静けさを表現し、和の世界観を損なわない配色に。Next.js と Framer Motion でスクロール連動の演出を実装し、企画からデザイン、実装まで一貫して担当。",
    description_en:
      "A landing page to win younger customers for a long-established wagashi shop. For people unsure what gift to bring, the flow surfaces seasonal flagship products at a glance. Generous spacing and vertical typesetting convey quietness and quality without breaking the Japanese aesthetic. Built with Next.js and Framer Motion for scroll-linked motion, handled end to end from planning to design to implementation.",
    tech_tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    sort_order: 1,
    created_at: "2026-05-20T00:00:00Z",
  },
  {
    slug: "history-museum-sample",
    category: "corporate",
    year: 2026,
    url: null,
    featured: true,
    thumbnail:
      "https://images.unsplash.com/photo-1565060169187-5284a3b56f93?auto=format&fit=crop&w=1200&q=80",
    title_ja: "地域歴史館 コーポレートサイト（サンプル）",
    title_en: "Regional History Museum Site (Sample)",
    description_ja:
      "地域の歴史館の来館促進と展示情報の発信を担うコーポレートサイト。来館前に展示・アクセスを把握したい層へ、情報を整理して提示。落ち着いた配色と明快なタイポグラフィで、年齢を問わず読みやすい設計に。Next.js の App Router で構築し、CMS 連携を見据えたデータ取得層を整備。企画から実装まで一貫対応。",
    description_en:
      "A corporate site to drive visits and broadcast exhibition information for a regional history museum. For visitors who want to grasp exhibits and access beforehand, the information is organized and presented clearly. A calm palette and legible typography keep it readable across ages. Built on Next.js App Router with a data layer ready for CMS integration, handled end to end.",
    tech_tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    sort_order: 2,
    created_at: "2026-04-10T00:00:00Z",
  },
  {
    slug: "theme-park-sample",
    category: "promotion",
    year: 2025,
    url: null,
    featured: true,
    thumbnail:
      "https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1200&q=80",
    title_ja: "テーマパーク 特設サイト（サンプル）",
    title_en: "Theme Park Campaign Site (Sample)",
    description_ja:
      "季節イベントの集客を狙うテーマパークの特設プロモーションサイト。家族連れへ、開催情報とアトラクションの魅力を躍動感ある体験で伝える。鮮やかな差し色とダイナミックな動きで高揚感を演出しつつ、可読性は確保。Next.js と GSAP でインタラクションを作り込み、企画・デザイン・実装を一貫して担当。",
    description_en:
      "A campaign microsite to draw crowds to a theme park's seasonal event. For families, it conveys event details and attraction appeal through a lively experience. Vivid accents and dynamic motion build excitement while keeping legibility intact. Interactions crafted with Next.js and GSAP, handled end to end from planning to design to implementation.",
    tech_tags: ["Next.js", "GSAP", "Tailwind CSS"],
    sort_order: 3,
    created_at: "2025-12-01T00:00:00Z",
  },
];
