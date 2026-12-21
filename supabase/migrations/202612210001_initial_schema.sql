-- Base service catalogue. No prices or real appointment durations are invented.
create extension if not exists pgcrypto;

create table if not exists public.services (
 id uuid primary key default gen_random_uuid(),
 slug text not null unique,
 name text not null,
 description text not null default '',
 price_mad numeric(10,2) check (price_mad is null or price_mad >= 0),
 duration_minutes integer not null default 60 check(duration_minutes between 15 and 600),
 duration_configured boolean not null default false,
 active boolean not null default true,
 home_service_enabled boolean not null default false,
 home_fee_mad numeric(10,2) not null default 0 check(home_fee_mad >= 0),
 image_url text,
 sort_order integer not null default 0,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

alter table public.services enable row level security;
create policy "Public can read active services" on public.services for select using(active=true);
