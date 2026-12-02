-- STARPEAK Media — films for the hero film wall, managed from /admin.
-- Run once in Supabase: Dashboard → SQL Editor → paste → Run.

create table if not exists public.hero_films (
  id            uuid primary key default gen_random_uuid(),
  title         text not null default '' check (char_length(title) <= 120),
  category      text not null default '' check (char_length(category) <= 60),
  video_url     text not null check (char_length(video_url) between 10 and 500),
  is_published  boolean not null default true,
  sort_order    integer not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists hero_films_order_idx on public.hero_films (sort_order, created_at);

drop trigger if exists touch_hero_films on public.hero_films;
create trigger touch_hero_films before update on public.hero_films
  for each row execute function public.touch_updated_at();

-- Same security model as the other tables: RLS on, no public policies.
alter table public.hero_films enable row level security;
alter table public.hero_films force row level security;
revoke all on public.hero_films from anon, authenticated;
grant all on public.hero_films to service_role;

-- Start with the film that is already on the site.
insert into public.hero_films (title, category, video_url, is_published, sort_order)
select 'Your Photos Are Still Breathing', 'Brand Story Film',
       'https://vimeo.com/share/261068ba-f022-4b38-8cf8-19fad7dbb053', true, 1
where not exists (select 1 from public.hero_films);
