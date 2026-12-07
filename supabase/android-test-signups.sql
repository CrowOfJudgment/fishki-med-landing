create table if not exists public.android_test_signups (
  email text primary key check (char_length(email) between 3 and 254 and email = lower(btrim(email))),
  submitted_at timestamptz not null default now()
);

alter table public.android_test_signups enable row level security;
revoke all on public.android_test_signups from public, anon, authenticated;
grant select, insert, delete on public.android_test_signups to service_role;
