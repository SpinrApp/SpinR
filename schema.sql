-- Run this once in Supabase: SQL Editor > New query > paste > Run
create table rides (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text, t0 bigint not null, p jsonb not null, hr int, cad int, km numeric,
  created_at timestamptz default now(),
  unique (user_id, t0)
);
create table routes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, segs jsonb not null,
  unique (user_id, name)
);
create table settings (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  ftp int default 200, weight int default 80
);
alter table rides enable row level security;
alter table routes enable row level security;
alter table settings enable row level security;
create policy "own rides" on rides for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own routes" on routes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own settings" on settings for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
