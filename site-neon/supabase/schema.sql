-- A Petty Locksmith: signed service authorizations from /authorize.
-- RLS is on with no policies, so the public key can't read or write the table directly.
-- The website adds forms only through submit_authorization(), which checks them first.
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
revoke all on public.authorizations from anon, authenticated;

create or replace function public.submit_authorization(f jsonb)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id uuid;
  sig text := f->>'signature_png';
begin
  if coalesce(length(trim(f->>'name')), 0) = 0
     or coalesce(length(trim(f->>'phone')), 0) = 0
     or sig is null or left(sig, 22) <> 'data:image/png;base64,'
     or length(sig) > 300000
     or coalesce((f->>'accepted_owner')::boolean, false) is false
     or coalesce((f->>'accepted_risks')::boolean, false) is false
     or coalesce((f->>'accepted_price')::boolean, false) is false then
    raise exception 'invalid authorization';
  end if;

  insert into authorizations (signed_at, name, phone, service, vehicle, plate, address, relation, quoted_price,
    accepted_owner, accepted_risks, accepted_price, signature_png, ip, user_agent)
  values (
    coalesce((f->>'signed_at')::timestamptz, now()),
    left(f->>'name', 200), left(f->>'phone', 40), left(f->>'service', 10), left(f->>'vehicle', 200),
    left(f->>'plate', 20), left(f->>'address', 200), left(f->>'relation', 20), left(f->>'quoted_price', 20),
    true, true, true, sig, left(f->>'ip', 60), left(f->>'user_agent', 300))
  returning id into new_id;
  return new_id;
end;
$$;

revoke all on function public.submit_authorization(jsonb) from public;
grant execute on function public.submit_authorization(jsonb) to anon, service_role;
