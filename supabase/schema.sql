-- 365 Adventures Interview Portal — Supabase schema
-- Run this in Supabase Dashboard → SQL Editor

-- Invites table
create table if not exists public.invites (
  id uuid primary key default gen_random_uuid(),
  token uuid not null unique default gen_random_uuid(),
  candidate_name text not null,
  candidate_email text not null,
  role_title text not null default '',
  status text not null default 'pending'
    check (status in ('pending', 'in_progress', 'completed', 'expired')),
  expires_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  completed_at timestamptz
);

create index if not exists invites_token_idx on public.invites (token);
create index if not exists invites_status_idx on public.invites (status);
create index if not exists invites_created_at_idx on public.invites (created_at desc);

alter table public.invites enable row level security;

-- Required when "Automatically expose new tables" is off in project settings.
-- Candidates use RPCs only; admins use the table via the authenticated role.
grant select, insert, update, delete on table public.invites to authenticated;
grant usage on schema public to authenticated, anon;

-- Admins (authenticated) can manage all invites
create policy "Admins can select invites"
  on public.invites for select
  to authenticated
  using (true);

create policy "Admins can insert invites"
  on public.invites for insert
  to authenticated
  with check (true);

create policy "Admins can update invites"
  on public.invites for update
  to authenticated
  using (true)
  with check (true);

create policy "Admins can delete invites"
  on public.invites for delete
  to authenticated
  using (true);

-- Public lookup by token (candidates are not logged in)
create or replace function public.get_invite_by_token(p_token uuid)
returns setof public.invites
language sql
security definer
set search_path = public
as $$
  select *
  from public.invites
  where token = p_token
  limit 1;
$$;

revoke all on function public.get_invite_by_token(uuid) from public;
grant execute on function public.get_invite_by_token(uuid) to anon, authenticated;

-- Mark invite started (pending → in_progress)
create or replace function public.mark_invite_started(p_token uuid)
returns public.invites
language plpgsql
security definer
set search_path = public
as $$
declare
  row public.invites;
begin
  update public.invites
  set
    status = 'in_progress',
    started_at = coalesce(started_at, now())
  where token = p_token
    and status = 'pending'
    and (expires_at is null or expires_at > now())
  returning * into row;

  if row.id is null then
    select * into row from public.invites where token = p_token;
  end if;

  return row;
end;
$$;

revoke all on function public.mark_invite_started(uuid) from public;
grant execute on function public.mark_invite_started(uuid) to anon, authenticated;

-- Mark invite completed
create or replace function public.mark_invite_completed(p_token uuid)
returns public.invites
language plpgsql
security definer
set search_path = public
as $$
declare
  row public.invites;
begin
  update public.invites
  set
    status = 'completed',
    completed_at = now()
  where token = p_token
    and status in ('pending', 'in_progress')
  returning * into row;

  if row.id is null then
    select * into row from public.invites where token = p_token;
  end if;

  return row;
end;
$$;

revoke all on function public.mark_invite_completed(uuid) from public;
grant execute on function public.mark_invite_completed(uuid) to anon, authenticated;
