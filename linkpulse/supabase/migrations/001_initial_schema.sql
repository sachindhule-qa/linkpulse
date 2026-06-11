-- LinkPulse initial schema

-- Profiles table (extends Supabase auth.users)
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  whatsapp_number text,
  plan text default 'free' check (plan in ('free', 'pro', 'agency')),
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz default now()
);

-- Monitors table
create table if not exists monitors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  url text not null,
  name text,
  slug text unique not null,
  interval_minutes int default 5,
  is_active boolean default true,
  last_status text default 'unknown' check (last_status in ('up', 'down', 'unknown')),
  last_checked timestamptz,
  last_response_time int,
  uptime_percentage float default 100,
  created_at timestamptz default now()
);

-- Incidents table
create table if not exists incidents (
  id uuid primary key default gen_random_uuid(),
  monitor_id uuid references monitors(id) on delete cascade not null,
  started_at timestamptz default now(),
  resolved_at timestamptz,
  duration_minutes int,
  is_resolved boolean default false
);

-- Checks history table
create table if not exists checks (
  id uuid primary key default gen_random_uuid(),
  monitor_id uuid references monitors(id) on delete cascade not null,
  checked_at timestamptz default now(),
  status text check (status in ('up', 'down')),
  response_time int,
  status_code int
);

-- Indexes
create index if not exists idx_monitors_user_id on monitors(user_id);
create index if not exists idx_monitors_slug on monitors(slug);
create index if not exists idx_monitors_is_active on monitors(is_active);
create index if not exists idx_checks_monitor_id on checks(monitor_id);
create index if not exists idx_checks_checked_at on checks(checked_at);
create index if not exists idx_incidents_monitor_id on incidents(monitor_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Enable RLS
alter table profiles enable row level security;
alter table monitors enable row level security;
alter table incidents enable row level security;
alter table checks enable row level security;

-- Profiles policies
create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

-- Monitors policies
create policy "Users can view own monitors"
  on monitors for select
  using (auth.uid() = user_id);

create policy "Users can insert own monitors"
  on monitors for insert
  with check (auth.uid() = user_id);

create policy "Users can update own monitors"
  on monitors for update
  using (auth.uid() = user_id);

create policy "Users can delete own monitors"
  on monitors for delete
  using (auth.uid() = user_id);

-- Incidents policies
create policy "Users can view incidents for own monitors"
  on incidents for select
  using (
    exists (
      select 1 from monitors
      where monitors.id = incidents.monitor_id
      and monitors.user_id = auth.uid()
    )
  );

-- Checks policies
create policy "Users can view checks for own monitors"
  on checks for select
  using (
    exists (
      select 1 from monitors
      where monitors.id = checks.monitor_id
      and monitors.user_id = auth.uid()
    )
  );
