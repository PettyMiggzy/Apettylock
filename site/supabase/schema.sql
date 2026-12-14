-- Signed service authorizations from /authorize.
-- Only the server (service role key) writes or reads this table; RLS blocks the public.
create table if not exists public.authorizations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  signed_at timestamptz,
  name text not null,
  phone text not null,
  service text,
  vehicle text,
  plate text,
  address text,
  relation text,
  quoted_price text,
  accepted_owner boolean not null,
  accepted_risks boolean not null,
  accepted_price boolean not null,
  signature_png text not null,
  ip text,
  user_agent text
);

alter table public.authorizations enable row level security;
