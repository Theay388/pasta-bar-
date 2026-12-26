-- Gianni's Pasta-Bar – Supabase-Schema (in Supabase: SQL Editor → Run)
create table if not exists public.anfragen (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  typ text not null check (typ in ('reservierung','catering')),
  name text not null, email text not null, telefon text not null,
  datum date not null, uhrzeit text, personen int not null,
  nachricht text, status text not null default 'neu' check (status in ('neu','bestaetigt','abgelehnt','erledigt'))
);
-- Nur der Server (Service-Role-Key) darf schreiben/lesen; öffentlicher Zugriff gesperrt.
alter table public.anfragen enable row level security;
-- (Keine Policies = kein Zugriff mit dem öffentlichen anon-Key.)
