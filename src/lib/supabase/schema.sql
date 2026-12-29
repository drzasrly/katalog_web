-- ============================================================================
-- Ardhi Studio — Future Admin Dashboard Database Schema (Supabase / PostgreSQL)
-- Aktifkan skema ini saat tahap lanjutan (server-side Auth + Database nyata).
-- Jangan pernah menggunakan localStorage untuk autentikasi atau data produksi.
-- ============================================================================

-- 1. Admin profiles linked to auth.users
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null check (role in ('super_admin', 'editor', 'sales')) default 'editor',
  created_at timestamptz not null default now()
);

-- 2. Service packages & pricing
create table if not exists public.service_packages (
  id text primary key,
  code text not null unique,
  name text not null,
  category text not null check (category in ('standar', 'custom')),
  price integer not null check (price >= 0),
  is_proposed boolean not null default false,
  is_recommended boolean not null default false,
  target_audience text not null,
  features jsonb not null default '[]'::jsonb,
  limitations jsonb not null default '[]'::jsonb,
  estimation_days text not null,
  warranty_days integer not null default 14,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 3. Add-on services
create table if not exists public.addon_services (
  id text primary key,
  name text not null,
  category text not null,
  price integer not null check (price >= 0),
  unit_label text not null,
  description text not null,
  is_proposed_price boolean not null default false,
  included_in_packages text[] not null default '{}',
  updated_at timestamptz not null default now()
);

-- 4. Portfolio items
create table if not exists public.portfolio_items (
  id text primary key,
  title text not null,
  subtitle text not null,
  badge text not null,
  categories text[] not null default '{}',
  description text not null,
  live_url text,
  disclaimer text not null,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 5. Maintenance plans
create table if not exists public.maintenance_plans (
  id text primary key,
  name text not null,
  monthly_price integer not null check (monthly_price >= 0),
  features jsonb not null default '[]'::jsonb,
  response_target text not null,
  updated_at timestamptz not null default now()
);

-- 6. FAQ items
create table if not exists public.faq_items (
  id text primary key,
  category text not null,
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 7. Site & contact settings (singleton)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  hero_headline text not null,
  hero_subheadline text not null,
  whatsapp_number text,
  contact_email text,
  portfolio_url text,
  instagram_handle text,
  updated_at timestamptz not null default now()
);

-- 8. Customer inquiries (leads)
create table if not exists public.customer_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business_name text not null,
  business_type text not null,
  whatsapp text not null,
  email text,
  interested_package text not null,
  budget_range text not null,
  requirements text not null,
  target_timeline text not null,
  status text not null check (status in ('new', 'contacted', 'quoted', 'negotiating', 'won', 'archived')) default 'new',
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS) on all tables
alter table public.admin_profiles enable row level security;
alter table public.service_packages enable row level security;
alter table public.addon_services enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.maintenance_plans enable row level security;
alter table public.faq_items enable row level security;
alter table public.site_settings enable row level security;
alter table public.customer_inquiries enable row level security;

-- Helper function to verify admin membership
create or replace function public.is_ardhi_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admin_profiles where id = auth.uid()
  );
$$;

-- Public read policies for catalog content
create policy "Public read packages" on public.service_packages for select using (true);
create policy "Public read addons" on public.addon_services for select using (true);
create policy "Public read published portfolio" on public.portfolio_items for select using (is_published = true);
create policy "Public read maintenance" on public.maintenance_plans for select using (true);
create policy "Public read faq" on public.faq_items for select using (true);
create policy "Public read settings" on public.site_settings for select using (true);

-- Public insert-only for customer inquiries (no public read!)
create policy "Public submit inquiry" on public.customer_inquiries for insert with check (true);

-- Admin full access policies
create policy "Admin manage packages" on public.service_packages for all using (public.is_ardhi_admin());
create policy "Admin manage addons" on public.addon_services for all using (public.is_ardhi_admin());
create policy "Admin manage portfolio" on public.portfolio_items for all using (public.is_ardhi_admin());
create policy "Admin manage maintenance" on public.maintenance_plans for all using (public.is_ardhi_admin());
create policy "Admin manage faq" on public.faq_items for all using (public.is_ardhi_admin());
create policy "Admin manage settings" on public.site_settings for all using (public.is_ardhi_admin());
create policy "Admin manage inquiries" on public.customer_inquiries for all using (public.is_ardhi_admin());
