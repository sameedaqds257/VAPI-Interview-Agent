-- Fix: 403 / permission denied on public.invites
-- Run once in Supabase → SQL Editor

grant usage on schema public to authenticated, anon;

grant select, insert, update, delete on table public.invites to authenticated;

-- Optional: reload PostgREST schema cache if table still 404s
notify pgrst, 'reload schema';
