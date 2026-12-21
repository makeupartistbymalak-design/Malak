-- Admin planner tasks: all rows are restricted to verified administrators.
create table if not exists public.admin_tasks (
 id uuid primary key default gen_random_uuid(),
 title text not null check(length(trim(title)) between 1 and 180),
 notes text,
 task_date date not null default (now() at time zone 'Africa/Casablanca')::date,
 due_time time,
 completed boolean not null default false,
 created_by uuid not null default auth.uid() references public.profiles(id),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists admin_tasks_date_idx on public.admin_tasks(task_date, completed);
alter table public.admin_tasks enable row level security;
drop policy if exists "admin tasks only" on public.admin_tasks;
create policy "admin tasks only" on public.admin_tasks for all using(public.is_admin()) with check(public.is_admin());
