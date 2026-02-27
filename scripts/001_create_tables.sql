-- Profiles table (auto-created on signup via trigger)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- Performance history table
create table if not exists public.performance_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  coding_score integer default 0,
  aptitude_score integer default 0,
  communication_score integer default 0,
  overall_readiness integer default 0,
  created_at timestamptz default now()
);

alter table public.performance_history enable row level security;
create policy "perf_select_own" on public.performance_history for select using (auth.uid() = user_id);
create policy "perf_insert_own" on public.performance_history for insert with check (auth.uid() = user_id);
create policy "perf_delete_own" on public.performance_history for delete using (auth.uid() = user_id);

-- Roadmaps table
create table if not exists public.roadmaps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  goal text not null,
  skills text[] default '{}',
  roadmap_json jsonb not null default '[]',
  created_at timestamptz default now()
);

alter table public.roadmaps enable row level security;
create policy "roadmaps_select_own" on public.roadmaps for select using (auth.uid() = user_id);
create policy "roadmaps_insert_own" on public.roadmaps for insert with check (auth.uid() = user_id);
create policy "roadmaps_update_own" on public.roadmaps for update using (auth.uid() = user_id);
create policy "roadmaps_delete_own" on public.roadmaps for delete using (auth.uid() = user_id);

-- Gamification table
create table if not exists public.gamification (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references auth.users(id) on delete cascade,
  current_streak integer default 0,
  total_points integer default 0,
  badge_level text default 'Beginner',
  last_activity_date date default current_date
);

alter table public.gamification enable row level security;
create policy "gamification_select_own" on public.gamification for select using (auth.uid() = user_id);
create policy "gamification_insert_own" on public.gamification for insert with check (auth.uid() = user_id);
create policy "gamification_update_own" on public.gamification for update using (auth.uid() = user_id);

-- Trigger to auto-create profile + gamification on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;

  insert into public.gamification (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
