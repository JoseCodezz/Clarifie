-- Clarifie database schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor → New query → paste → Run)
-- against your project. It is idempotent — safe to run more than once.
--
-- Creates: profiles, classes, deadlines (+ RLS policies) and the signup trigger
-- that auto-creates a profile row for each new auth user.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id                  uuid primary key references auth.users (id) on delete cascade,
  full_name           text,
  school              text,
  grad_year           text,
  major               text,
  onboarded           boolean     not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  school_type         text,
  academic_year       text,
  minor               text,
  expected_graduation text,
  gpa_range           text,
  workload            text,
  goals               text[]      not null default '{}'::text[]
);

create table if not exists public.classes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  name       text not null,
  code       text,
  color      text,
  created_at timestamptz not null default now()
);

create table if not exists public.deadlines (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  class_id   uuid references public.classes (id) on delete set null,
  title      text not null,
  due_at     timestamptz,
  status     text not null default 'pending' check (status in ('pending', 'done')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles  enable row level security;
alter table public.classes   enable row level security;
alter table public.deadlines enable row level security;

drop policy if exists "Users can view their own profile"   on public.profiles;
drop policy if exists "Users can update their own profile"  on public.profiles;
drop policy if exists "Users manage their own classes"      on public.classes;
drop policy if exists "Users manage their own deadlines"    on public.deadlines;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users manage their own classes"
  on public.classes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage their own deadlines"
  on public.deadlines for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Functions + triggers
-- ---------------------------------------------------------------------------

-- Keep profiles.updated_at fresh on every update.
create or replace function public.touch_updated_at()
  returns trigger
  language plpgsql
  set search_path to ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

-- Create a profile row automatically whenever a new auth user signs up.
create or replace function public.handle_new_user()
  returns trigger
  language plpgsql
  security definer
  set search_path to ''
as $$
begin
  insert into public.profiles (id, full_name, school_type)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'school_type'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
