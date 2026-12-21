create extension if not exists pgcrypto;

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price_mad numeric(10,2) not null default 0,
  duration_minutes integer not null default 60,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  service_id uuid references public.services(id),
  requested_date date not null,
  requested_time time not null,
  notes text,
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled','completed')),
  created_at timestamptz not null default now()
);

alter table public.services enable row level security;
alter table public.bookings enable row level security;

create policy "Public can read active services" on public.services
for select using (active = true);

create policy "Public can submit booking requests" on public.bookings
for insert with check (true);

insert into public.services (name, description, price_mad, duration_minutes) values
('Bridal Makeup','Elegant long-wear bridal look',1500,120),
('Soft Glam','Natural polished glam',500,75),
('Full Glam','Statement evening makeup',700,90),
('Engagement Makeup','Radiant engagement look',900,100),
('Party Makeup','Special occasion makeup',450,60),
('Makeup Lesson','Personal makeup session',600,90),
('Hair & Makeup','Complete event styling',1100,150)
on conflict do nothing;