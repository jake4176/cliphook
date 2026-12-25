-- ClipHook Monetization Backend Schema (Supabase / PostgreSQL)
-- Run in Supabase SQL Editor or via: supabase db push

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  plan_expires_at timestamptz,
  ai_credits int not null default 0 check (ai_credits >= 0),
  provider_customer_id text,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Users can only read their own profile. Plan/credits mutations require service_role (Edge Functions).
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create table if not exists public.episodes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default '제목 없음',
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.episodes enable row level security;

drop policy if exists "episodes_crud_own" on public.episodes;
create policy "episodes_crud_own"
  on public.episodes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Auto-create profile row on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, plan, ai_credits)
  values (new.id, new.email, 'free', 0)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Atomic credit decrement RPC for Edge Function (service_role only)
create or replace function public.decrement_ai_credit(target_user uuid)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  remaining int;
begin
  update public.profiles
     set ai_credits = ai_credits - 1,
         updated_at = now()
   where id = target_user
     and ai_credits > 0
  returning ai_credits into remaining;

  if not found then
    return -1;
  end if;
  return remaining;
end;
$$;

revoke all on function public.decrement_ai_credit(uuid) from anon, authenticated;
grant execute on function public.decrement_ai_credit(uuid) to service_role;
