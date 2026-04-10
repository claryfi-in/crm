create extension if not exists pgcrypto;
create type app_role as enum ('owner','admin','manager','agent','viewer');
create type customer_status as enum ('lead','kyc_pending','active','paused','at_risk','churned');
create type deal_stage as enum ('prospect','qualified','proposal','negotiation','won','lost');
create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamptz not null default now()
);
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  organization_id uuid not null references organizations(id) on delete cascade,
  full_name text not null,
  role app_role not null default 'agent',
  created_at timestamptz not null default now()
);
create table customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  owner_id uuid references profiles(id),
  legal_name text not null,
  contact_email text,
  status customer_status not null default 'lead',
  monthly_revenue numeric(12,2) not null default 0,
  risk_score int not null default 0 check (risk_score between 0 and 100),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create table deals (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  customer_id uuid references customers(id) on delete set null,
  owner_id uuid references profiles(id),
  title text not null,
  stage deal_stage not null default 'prospect',
  amount numeric(12,2) not null default 0,
  expected_close_date date,
  created_at timestamptz not null default now()
);
create table activities (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  customer_id uuid references customers(id) on delete cascade,
  actor_id uuid references profiles(id),
  activity_type text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table organizations enable row level security;
alter table profiles enable row level security;
alter table customers enable row level security;
alter table deals enable row level security;
alter table activities enable row level security;
create or replace function current_org_id() returns uuid language sql stable as $$
  select organization_id from profiles where id = auth.uid()
$$;
create policy "org members can read organization" on organizations for select using (id = current_org_id());
create policy "users read own org profile set" on profiles for select using (organization_id = current_org_id());
create policy "users update own profile" on profiles for update using (id = auth.uid());
create policy "org customers read" on customers for select using (organization_id = current_org_id());
create policy "org customers write" on customers for all using (organization_id = current_org_id()) with check (organization_id = current_org_id());
create policy "org deals read" on deals for select using (organization_id = current_org_id());
create policy "org deals write" on deals for all using (organization_id = current_org_id()) with check (organization_id = current_org_id());
create policy "org activities read" on activities for select using (organization_id = current_org_id());
create policy "org activities insert" on activities for insert with check (organization_id = current_org_id());
create index customers_org_status_idx on customers (organization_id, status);
create index deals_org_stage_idx on deals (organization_id, stage);
create index activities_org_created_idx on activities (organization_id, created_at desc);
