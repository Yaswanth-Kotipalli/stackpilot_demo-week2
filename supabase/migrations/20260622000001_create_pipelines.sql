-- StackPilot: pipelines table with RLS
-- Apply in Supabase SQL Editor

create table if not exists public.pipelines (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name                 text not null,
  requirements         jsonb not null,
  recommended_services jsonb not null,
  default_cost         numeric not null check (default_cost >= 0),
  optimized_cost       numeric not null check (optimized_cost >= 0),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

-- Auto-update updated_at on row modification
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger pipelines_set_updated_at
  before update on public.pipelines
  for each row execute procedure public.set_updated_at();

-- Enable Row Level Security
alter table public.pipelines enable row level security;

-- Users may only access their own rows
create policy "select own pipelines"
  on public.pipelines for select
  using (auth.uid() = user_id);

create policy "insert own pipelines"
  on public.pipelines for insert
  with check (auth.uid() = user_id);

create policy "update own pipelines"
  on public.pipelines for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "delete own pipelines"
  on public.pipelines for delete
  using (auth.uid() = user_id);
