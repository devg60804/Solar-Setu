-- Database schema for Solar Setu (Surya Setu)
-- https://supabase.com/docs

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Leads table - stores form submissions from Homes and Business sections
create table if not exists public.leads (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  mobile text not null,
  city text not null,
  discom text not null,
  monthly_bill numeric not null,
  connected_load text,
  requirement text not null check (requirement in ('epc', 'consulting', 'both')),
  message text,
  subsidy_amount numeric,
  plan_type text check (plan_type in ('subsidy-assisted', 'premium-express')),
  source 'homes' | 'business' not null,
  status text default 'new' check (status in ('new', 'contacted', 'qualified', 'converted', 'lost')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable row level security
alter table public.leads enable row level security;

-- Rate limits table - prevents form spam
create table if not exists public.rate_limits (
  id uuid primary key default uuid_generate_v4(),
  ip_address text not null,
  endpoint text not null,
  count integer not null default 1,
  last_submitted timestamp with time zone default timezone('utc'::text, now()),
  unique (ip_address, endpoint)
);

alter table public.rate_limits enable row level security;

-- Admin users table - for dashboard access
create table if not exists public.admin_users (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  name text,
  role text default 'admin' check (role in ('admin', 'superadmin')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  last_login_at timestamp with time zone
);

alter table public.admin_users enable row level security;

-- RLS Policies

-- Leads: anonymous can insert, authenticated users can manage
create policy "Allow anonymous lead submission" on public.leads
  for insert with check (true);

create policy "Allow authenticated lead management" on public.leads
  using (true);

-- Rate limits: allow select for monitoring
create policy "Allow rate limit monitoring" on public.rate_limits
  for select using (true);

-- Admin users: allow admin management
create policy "Allow admin user management" on public.admin_users
  using (true);

-- Comments table for post-installation feedback (optional extension)
create table if not exists public.comments (
  id uuid primary key default uuid_generate_v4(),
  lead_id uuid references public.leads(on delete cascade),
  rating integer check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

comment on table public.leads is 'Store lead submissions from solar EPC and consulting forms';
comment on column public.leads.requirement is 'Type of service requested: homes-subsidy-assisted, homes-premium-express, build-epc, or advise-consulting';
comment on column public.leads.status is 'Lead status: new, contacted, qualified, converted, or lost';