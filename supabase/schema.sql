  -- Run this in Supabase Dashboard > SQL Editor.
  -- This table accepts public quote requests. Anonymous visitors cannot read,
  -- update, or delete enquiries.

  create table if not exists public.quote_requests (
    id uuid primary key default gen_random_uuid(),
    created_at timestamptz not null default now(),
    full_name text not null check (char_length(full_name) between 2 and 100),
    email text not null check (char_length(email) <= 254),
    phone text not null check (char_length(phone) between 7 and 30),
    service text not null check (char_length(service) between 2 and 80),
    preferred_date date,
    zip_code text check (zip_code is null or char_length(zip_code) <= 12),
    message text check (message is null or char_length(message) <= 1500)
  );

  alter table public.quote_requests enable row level security;

  drop policy if exists "Anyone can submit a quote request" on public.quote_requests;
  create policy "Anyone can submit a quote request"
  on public.quote_requests
  for insert
  to anon, authenticated
  with check (true);

  -- No SELECT policy is intentionally created. Public visitors can submit,
  -- but cannot read customer enquiries. Review submissions in the Supabase
  -- dashboard using an authorized account.
