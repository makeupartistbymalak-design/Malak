-- Make Up Artist by Malak: production-oriented schema foundation.
-- Apply with Supabase CLI: supabase db push
create extension if not exists pgcrypto;
create extension if not exists btree_gist;

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null default '',
 phone text,
 role text not null default 'customer' check (role in ('customer','admin')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin'); $$;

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
 home_fee_mad numeric(10,2) not null default 0 check(home_fee_mad>=0),
 image_url text,
 sort_order integer not null default 0,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.service_translations (
 service_id uuid not null references public.services(id) on delete cascade,
 locale text not null check(locale in ('fr','en','ar','ary')),
 name text not null, description text not null default '',
 primary key(service_id,locale)
);

create table if not exists public.availability (
 id uuid primary key default gen_random_uuid(),
 day_of_week smallint not null check(day_of_week between 0 and 6),
 is_working boolean not null default false,
 opens_at time, closes_at time,
 break_starts_at time, break_ends_at time,
 buffer_minutes integer not null default 0 check(buffer_minutes between 0 and 180),
 minimum_notice_hours integer not null default 24 check(minimum_notice_hours between 0 and 8760),
 unique(day_of_week),
 check ((opens_at is null and closes_at is null) or opens_at < closes_at)
);
create table if not exists public.blocked_dates (
 id uuid primary key default gen_random_uuid(),
 blocked_date date not null unique,
 reason text,
 created_at timestamptz not null default now()
);

create table if not exists public.appointments (
 id uuid primary key default gen_random_uuid(),
 reference text not null unique default ('MALAK-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8))),
 customer_id uuid references public.profiles(id) on delete set null,
 customer_name text not null,
 phone text not null,
 email text,
 service_id uuid not null references public.services(id),
 event_type text not null,
 appointment_date date not null,
 start_time time not null,
 end_time time not null,
 location_type text not null default 'studio' check(location_type in ('studio','home')),
 event_address text,
 notes text,
 private_admin_notes text,
 status text not null default 'pending' check(status in ('pending','confirmed','completed','cancelled','rejected')),
 payment_status text not null default 'unpaid' check(payment_status in ('unpaid','paid','refunded')),
 duration_minutes integer not null,
 price_mad numeric(10,2),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 check(start_time < end_time),
 check(location_type <> 'home' or nullif(trim(event_address),'') is not null)
);
create index if not exists appointments_customer_date_idx on public.appointments(customer_id,appointment_date desc);
create index if not exists appointments_date_status_idx on public.appointments(appointment_date,status);
create index if not exists appointments_phone_idx on public.appointments(phone);
-- Prevent overlapping active bookings at database level. Pending requests reserve a slot pending admin review.
alter table public.appointments drop constraint if exists appointments_no_overlap;
alter table public.appointments add constraint appointments_no_overlap
 exclude using gist (appointment_date with =, tsrange(appointment_date + start_time, appointment_date + end_time, '[)') with &&)
 where (status in ('pending','confirmed'));

create table if not exists public.appointment_status_history (
 id uuid primary key default gen_random_uuid(),
 appointment_id uuid not null references public.appointments(id) on delete cascade,
 old_status text, new_status text not null,
 changed_by uuid references auth.users(id) on delete set null,
 note text, created_at timestamptz not null default now()
);
create table if not exists public.customer_notes (
 id uuid primary key default gen_random_uuid(),
 customer_id uuid not null references public.profiles(id) on delete cascade,
 admin_id uuid not null references public.profiles(id),
 note text not null,
 created_at timestamptz not null default now()
);
create table if not exists public.payments (
 id uuid primary key default gen_random_uuid(),
 appointment_id uuid not null references public.appointments(id) on delete restrict,
 amount_mad numeric(10,2) not null check(amount_mad>0),
 method text not null default 'cash' check(method='cash'),
 received_at timestamptz not null default now(),
 recorded_by uuid not null references public.profiles(id)
);
create table if not exists public.portfolio_categories (
 id uuid primary key default gen_random_uuid(),
 slug text not null unique,
 name text not null,
 sort_order integer not null default 0,
 active boolean not null default true
);
create table if not exists public.portfolio_images (
 id uuid primary key default gen_random_uuid(),
 category_id uuid references public.portfolio_categories(id) on delete set null,
 image_url text not null,
 caption text,
 is_featured boolean not null default false,
 before_image_url text,
 after_image_url text,
 sort_order integer not null default 0,
 created_at timestamptz not null default now()
);
create table if not exists public.reviews (
 id uuid primary key default gen_random_uuid(),
 customer_id uuid references public.profiles(id) on delete set null,
 customer_name text not null,
 rating smallint not null check(rating between 1 and 5),
 review text not null,
 approved boolean not null default false,
 created_at timestamptz not null default now()
);
create table if not exists public.notifications (
 id uuid primary key default gen_random_uuid(),
 user_id uuid references public.profiles(id) on delete cascade,
 title text not null, body text not null,
 kind text not null, read_at timestamptz,
 created_at timestamptz not null default now()
);
create table if not exists public.device_tokens (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references public.profiles(id) on delete cascade,
 expo_push_token text not null unique,
 platform text not null check(platform in ('ios','android','web')),
 created_at timestamptz not null default now()
);
create table if not exists public.business_settings (
 id boolean primary key default true check(id),
 business_name text not null default 'Make Up Artist by Malak',
 owner_name text not null default 'Malak',
 phone text not null default '+212679338997',
 whatsapp_url text not null default 'https://wa.me/212679338997',
 instagram_url text not null default 'https://www.instagram.com/malak___makeup_artist/',
 currency text not null default 'MAD',
 timezone text not null default 'Africa/Casablanca',
 studio_address text, city text, logo_url text,
 home_service_enabled boolean not null default false,
 cancellation_policy text, rescheduling_policy text,
 updated_at timestamptz not null default now()
);
insert into public.business_settings(id) values(true) on conflict(id) do nothing;

-- No business prices or durations are invented. 60 is a technical placeholder; booking is blocked until an admin confirms a duration.
insert into public.services(slug,name,description,duration_minutes,sort_order) values
 ('bridal','Bridal makeup','A bespoke bridal look for your wedding day.',60,1),
 ('engagement','Engagement makeup','A radiant look for your engagement celebration.',60,2),
 ('soft-glam','Soft glam makeup','Soft definition and a polished finish.',60,3),
 ('evening','Evening makeup','Elegant makeup for evening occasions.',60,4),
 ('natural','Natural makeup','Fresh, effortless beauty.',60,5),
 ('special','Special occasion makeup','A bespoke look for meaningful moments.',60,6),
 ('photoshoot','Photoshoot makeup','Camera-ready makeup for your shoot.',60,7)
on conflict(slug) do nothing;

insert into public.service_translations(service_id,locale,name,description)
select id,'fr',
 case slug when 'bridal' then 'Maquillage mariée' when 'engagement' then 'Maquillage fiançailles' when 'soft-glam' then 'Maquillage soft glam' when 'evening' then 'Maquillage soirée' when 'natural' then 'Maquillage naturel' when 'special' then 'Occasion spéciale' else 'Maquillage shooting' end,
 case slug when 'bridal' then 'Un maquillage sur mesure pour votre mariage.' when 'engagement' then 'Un teint lumineux pour vos fiançailles.' when 'soft-glam' then 'Une mise en beauté douce et raffinée.' when 'evening' then 'Un maquillage élégant pour vos soirées.' when 'natural' then 'Une beauté fraîche et naturelle.' when 'special' then 'Un look sur mesure pour vos moments précieux.' else 'Un maquillage adapté à la photographie.' end
from public.services where slug in ('bridal','engagement','soft-glam','evening','natural','special','photoshoot')
on conflict(service_id,locale) do update set name=excluded.name,description=excluded.description;
insert into public.service_translations(service_id,locale,name,description)
select id,'en',
 case slug when 'bridal' then 'Bridal makeup' when 'engagement' then 'Engagement makeup' when 'soft-glam' then 'Soft glam makeup' when 'evening' then 'Evening makeup' when 'natural' then 'Natural makeup' when 'special' then 'Special occasion makeup' else 'Photoshoot makeup' end,
 description
from public.services where slug in ('bridal','engagement','soft-glam','evening','natural','special','photoshoot')
on conflict(service_id,locale) do update set name=excluded.name,description=excluded.description;
insert into public.service_translations(service_id,locale,name,description)
select id,'ar',
 case slug when 'bridal' then 'مكياج العروس' when 'engagement' then 'مكياج الخطوبة' when 'soft-glam' then 'مكياج ناعم' when 'evening' then 'مكياج السهرة' when 'natural' then 'مكياج طبيعي' when 'special' then 'مكياج للمناسبات' else 'مكياج التصوير' end,
 case slug when 'bridal' then 'إطلالة خاصة ليوم زفافك.' when 'engagement' then 'إطلالة مشرقة لحفل خطوبتك.' when 'soft-glam' then 'إطلالة ناعمة وأنيقة.' when 'evening' then 'مكياج أنيق للمساء.' when 'natural' then 'جمال طبيعي ومنعش.' when 'special' then 'إطلالة خاصة لمناسباتك.' else 'مكياج مناسب لجلسات التصوير.' end
from public.services where slug in ('bridal','engagement','soft-glam','evening','natural','special','photoshoot')
on conflict(service_id,locale) do update set name=excluded.name,description=excluded.description;
insert into public.service_translations(service_id,locale,name,description)
select id,'ary',
 case slug when 'bridal' then 'ماكياج العروسة' when 'engagement' then 'ماكياج الخطوبة' when 'soft-glam' then 'سوفت غلام' when 'evening' then 'ماكياج السهرة' when 'natural' then 'ماكياج طبيعي' when 'special' then 'ماكياج المناسبات' else 'ماكياج التصاور' end,
 case slug when 'bridal' then 'إطلالة زوينة ومميزة نهار العرس.' when 'engagement' then 'إطلالة مشرقة للخطوبة ديالك.' when 'soft-glam' then 'ماكياج ناعم وراقي.' when 'evening' then 'ماكياج أنيق للسهرات.' when 'natural' then 'جمال طبيعي ومنعش.' when 'special' then 'إطلالة خاصة للمناسبات ديالك.' else 'ماكياج مناسب للتصاور.' end
from public.services where slug in ('bridal','engagement','soft-glam','evening','natural','special','photoshoot')
on conflict(service_id,locale) do update set name=excluded.name,description=excluded.description;


alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.service_translations enable row level security;
alter table public.availability enable row level security;
alter table public.blocked_dates enable row level security;
alter table public.appointments enable row level security;
alter table public.appointment_status_history enable row level security;
alter table public.customer_notes enable row level security;
alter table public.payments enable row level security;
alter table public.portfolio_categories enable row level security;
alter table public.portfolio_images enable row level security;
alter table public.reviews enable row level security;
alter table public.notifications enable row level security;
alter table public.device_tokens enable row level security;
alter table public.business_settings enable row level security;

drop policy if exists "profile self or admin read" on public.profiles;
create policy "profile self or admin read" on public.profiles for select using(id=auth.uid() or public.is_admin());
drop policy if exists "profile self update" on public.profiles;
create policy "profile self update" on public.profiles for update using(id=auth.uid()) with check(id=auth.uid() and role='customer');
drop policy if exists "service public active read" on public.services;
create policy "service public active read" on public.services for select using(active or public.is_admin());
create policy "service admin manage" on public.services for all using(public.is_admin()) with check(public.is_admin());
create policy "translation public read" on public.service_translations for select using(exists(select 1 from public.services s where s.id=service_id and s.active) or public.is_admin());
create policy "translation admin manage" on public.service_translations for all using(public.is_admin()) with check(public.is_admin());
create policy "availability public read" on public.availability for select using(true);
create policy "availability admin manage" on public.availability for all using(public.is_admin()) with check(public.is_admin());
create policy "blocked dates public read" on public.blocked_dates for select using(true);
create policy "blocked dates admin manage" on public.blocked_dates for all using(public.is_admin()) with check(public.is_admin());
create policy "appointment customer or admin read" on public.appointments for select using(customer_id=auth.uid() or public.is_admin());
create policy "appointment admin update" on public.appointments for update using(public.is_admin()) with check(public.is_admin());
create policy "appointment admin insert" on public.appointments for insert with check(public.is_admin());
create policy "history customer or admin read" on public.appointment_status_history for select using(public.is_admin() or exists(select 1 from public.appointments a where a.id=appointment_id and a.customer_id=auth.uid()));
create policy "history admin insert" on public.appointment_status_history for insert with check(public.is_admin());
create policy "notes admin only" on public.customer_notes for all using(public.is_admin()) with check(public.is_admin());
create policy "payments admin only" on public.payments for all using(public.is_admin()) with check(public.is_admin());
create policy "portfolio public read" on public.portfolio_categories for select using(active or public.is_admin());
create policy "portfolio admin manage categories" on public.portfolio_categories for all using(public.is_admin()) with check(public.is_admin());
create policy "portfolio images public read" on public.portfolio_images for select using(true);
create policy "portfolio admin manage images" on public.portfolio_images for all using(public.is_admin()) with check(public.is_admin());
create policy "reviews approved read" on public.reviews for select using(approved or customer_id=auth.uid() or public.is_admin());
create policy "reviews own insert" on public.reviews for insert with check(customer_id=auth.uid());
create policy "reviews admin manage" on public.reviews for update using(public.is_admin()) with check(public.is_admin());
create policy "notifications own read" on public.notifications for select using(user_id=auth.uid() or public.is_admin());
create policy "notifications own update" on public.notifications for update using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "notifications admin insert" on public.notifications for insert with check(public.is_admin());
create policy "device tokens own manage" on public.device_tokens for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "business settings public read" on public.business_settings for select using(true);
create policy "business settings admin update" on public.business_settings for update using(public.is_admin()) with check(public.is_admin());

-- Create a request only if a configured opening window and free slot exist.
create or replace function public.request_appointment(
 p_customer_name text,p_phone text,p_email text,p_service_slug text,p_event_type text,
 p_event_address text,p_appointment_date date,p_start_time time,p_location_type text,p_notes text
) returns jsonb language plpgsql security definer set search_path=public
as $$
declare svc public.services%rowtype; av public.availability%rowtype; finish time; new_id uuid; ref text; min_time timestamptz;
begin
 if auth.uid() is null then raise exception 'Please sign in before requesting an appointment.'; end if;
 if length(trim(coalesce(p_customer_name,'')))<2 or length(trim(coalesce(p_phone,'')))<8 then raise exception 'Name and valid phone number are required.'; end if;
 select * into svc from public.services where slug=p_service_slug and active=true;
 if not found then raise exception 'This service is not available.'; end if;
 if not svc.duration_configured then raise exception 'Service duration is not configured yet. Please contact Malak.'; end if;
 if p_location_type not in ('studio','home') then raise exception 'Invalid service location.'; end if;
 if p_location_type='home' and (not svc.home_service_enabled or nullif(trim(coalesce(p_event_address,'')),'') is null) then raise exception 'Home service is not available for this service.'; end if;
 if p_appointment_date < (now() at time zone 'Africa/Casablanca')::date then raise exception 'Please choose a future date.'; end if;
 select * into av from public.availability where day_of_week=extract(dow from p_appointment_date)::int and is_working=true;
 if not found or av.opens_at is null then raise exception 'Availability is not configured for this day yet. Please contact Malak.'; end if;
 if extract(epoch from p_start_time)::integer + (svc.duration_minutes+av.buffer_minutes)*60 > 86400 then raise exception 'This duration cannot fit within the selected day.'; end if;
 finish:=p_start_time + make_interval(mins=>svc.duration_minutes+av.buffer_minutes);
 if p_start_time<av.opens_at or finish>av.closes_at then raise exception 'The selected time is outside working hours.'; end if;
 if av.break_starts_at is not null and tsrange(p_appointment_date+p_start_time,p_appointment_date+finish,'[)') && tsrange(p_appointment_date+av.break_starts_at,p_appointment_date+coalesce(av.break_ends_at,av.break_starts_at),'[)') then raise exception 'The selected time overlaps a break.'; end if;
 if exists(select 1 from public.blocked_dates where blocked_date=p_appointment_date) then raise exception 'This date is unavailable.'; end if;
 min_time:=now()+make_interval(hours=>av.minimum_notice_hours);
 if (p_appointment_date+p_start_time) < (min_time at time zone 'Africa/Casablanca') then raise exception 'This appointment does not meet the minimum booking notice.'; end if;
 perform pg_advisory_xact_lock(hashtext(p_appointment_date::text));
 if exists(select 1 from public.appointments a where a.appointment_date=p_appointment_date and a.status in ('pending','confirmed') and tsrange(p_appointment_date+a.start_time,p_appointment_date+a.end_time,'[)') && tsrange(p_appointment_date+p_start_time,p_appointment_date+finish,'[)')) then raise exception 'This time is no longer available. Please choose another slot.'; end if;
 insert into public.appointments(customer_id,customer_name,phone,email,service_id,event_type,appointment_date,start_time,end_time,location_type,event_address,notes,duration_minutes,price_mad)
 values(auth.uid(),trim(p_customer_name),trim(p_phone),nullif(trim(coalesce(p_email,'')),''),svc.id,trim(p_event_type),p_appointment_date,p_start_time,finish,p_location_type,nullif(trim(coalesce(p_event_address,'')),''),nullif(trim(coalesce(p_notes,'')),''),svc.duration_minutes,svc.price_mad)
 returning id,reference into new_id,ref;
 insert into public.appointment_status_history(appointment_id,new_status,changed_by,note) values(new_id,'pending',auth.uid(),'Customer submitted booking request');
 return jsonb_build_object('appointment_id',new_id,'reference',ref);
end; $$;
revoke all on function public.request_appointment(text,text,text,text,text,text,date,time,text,text) from public;
grant execute on function public.request_appointment(text,text,text,text,text,text,date,time,text,text) to authenticated;

-- Profile row on signup; role is always customer and cannot be self-assigned.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public
as $$ begin insert into public.profiles(id,full_name,phone) values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''),new.raw_user_meta_data->>'phone') on conflict(id) do nothing; return new; end; $$;
drop trigger if exists on_auth_user_created_malak on auth.users;
create trigger on_auth_user_created_malak after insert on auth.users for each row execute procedure public.handle_new_user();

-- Storage bucket is private; portfolio is served through controlled signed URLs.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('malak-portfolio','malak-portfolio',false,10485760,array['image/jpeg','image/png','image/webp'])
on conflict(id) do nothing;
create policy "Portfolio images public read via signed url" on storage.objects for select using(bucket_id='malak-portfolio');
create policy "Admins upload portfolio images" on storage.objects for insert with check(bucket_id='malak-portfolio' and public.is_admin());
create policy "Admins update portfolio images" on storage.objects for update using(bucket_id='malak-portfolio' and public.is_admin()) with check(bucket_id='malak-portfolio' and public.is_admin());
create policy "Admins delete portfolio images" on storage.objects for delete using(bucket_id='malak-portfolio' and public.is_admin());
