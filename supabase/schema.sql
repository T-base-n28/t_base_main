-- T-base portfolio — works table + storage
-- Run in the Supabase SQL editor.

create table if not exists public.works (
  slug            text primary key,
  category        text not null,
  year            integer not null,
  url             text,
  featured        boolean not null default false,
  thumbnail       text not null,
  title_ja        text not null,
  title_en        text not null,
  description_ja  text not null,
  description_en  text not null,
  tech_tags       text[] not null default '{}',
  sort_order      integer,
  created_at      timestamptz not null default now()
);

create index if not exists works_created_at_idx on public.works (created_at desc);
create index if not exists works_featured_idx on public.works (featured);
create index if not exists works_category_idx on public.works (category);

-- Row Level Security: public read-only access (front-end is view-only).
alter table public.works enable row level security;

drop policy if exists "Public read works" on public.works;
create policy "Public read works"
  on public.works
  for select
  using (true);

-- Storage bucket for thumbnails (public read).
insert into storage.buckets (id, name, public)
values ('works', 'works', true)
on conflict (id) do nothing;

drop policy if exists "Public read works bucket" on storage.objects;
create policy "Public read works bucket"
  on storage.objects
  for select
  using (bucket_id = 'works');

-- Sample seed rows (keep the "（サンプル）" / "(Sample)" label).
insert into public.works
  (slug, category, year, url, featured, thumbnail, title_ja, title_en, description_ja, description_en, tech_tags, sort_order, created_at)
values
  ('wagashi-lp-sample', 'landing-page', 2026, null, true,
   'https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=1200&q=80',
   '和菓子屋 オンラインストア LP（サンプル）', 'Wagashi Online Store LP (Sample)',
   '老舗和菓子店の若年層向け新規顧客獲得を狙ったランディングページ。手土産選びに迷う層へ、季節の主力商品を一望できる導線を設計。余白と縦組みで上質さと静けさを表現し、和の世界観を損なわない配色に。Next.js と Framer Motion でスクロール連動の演出を実装し、企画からデザイン、実装まで一貫して担当。',
   'A landing page to win younger customers for a long-established wagashi shop. For people unsure what gift to bring, the flow surfaces seasonal flagship products at a glance. Generous spacing and vertical typesetting convey quietness and quality. Built with Next.js and Framer Motion, handled end to end.',
   array['Next.js','Tailwind CSS','Framer Motion'], 1, '2026-05-20T00:00:00Z'),
  ('history-museum-sample', 'corporate', 2026, null, true,
   'https://images.unsplash.com/photo-1565060169187-5284a3b56f93?auto=format&fit=crop&w=1200&q=80',
   '地域歴史館 コーポレートサイト（サンプル）', 'Regional History Museum Site (Sample)',
   '地域の歴史館の来館促進と展示情報の発信を担うコーポレートサイト。来館前に展示・アクセスを把握したい層へ、情報を整理して提示。落ち着いた配色と明快なタイポグラフィで読みやすい設計に。Next.js の App Router で構築し、企画から実装まで一貫対応。',
   'A corporate site to drive visits for a regional history museum. Information is organized for visitors who want to grasp exhibits and access beforehand. A calm palette and legible typography keep it readable across ages. Built on Next.js App Router, handled end to end.',
   array['Next.js','TypeScript','Tailwind CSS'], 2, '2026-04-10T00:00:00Z'),
  ('theme-park-sample', 'promotion', 2025, null, true,
   'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1200&q=80',
   'テーマパーク 特設サイト（サンプル）', 'Theme Park Campaign Site (Sample)',
   '季節イベントの集客を狙うテーマパークの特設プロモーションサイト。家族連れへ、開催情報とアトラクションの魅力を躍動感ある体験で伝える。鮮やかな差し色とダイナミックな動きで高揚感を演出しつつ可読性を確保。Next.js と GSAP でインタラクションを作り込み、企画・デザイン・実装を一貫担当。',
   'A campaign microsite to draw crowds to a theme park''s seasonal event. For families, it conveys event details through a lively experience. Vivid accents and dynamic motion build excitement while keeping legibility. Crafted with Next.js and GSAP, handled end to end.',
   array['Next.js','GSAP','Tailwind CSS'], 3, '2025-12-01T00:00:00Z')
on conflict (slug) do nothing;
