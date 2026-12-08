-- Run this SQL in your Supabase SQL Editor to create tables, grants, and tightened RLS policies for 3D Pet Shop.

create table if not exists public.products (
  id text primary key,
  name text not null,
  price integer not null,
  image text not null,
  description text not null,
  size text not null default '10cm',
  material text not null default 'PLA',
  model_url text
);

alter table public.products add column if not exists model_url text;

create table if not exists public.custom_orders (
  id uuid primary key default gen_random_uuid(),
  pet_name text not null,
  pet_type text not null,
  size text not null,
  note text,
  image_url text,
  status text not null default 'New',
  created_at timestamp with time zone not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  customer_email text,
  items jsonb not null,
  total integer not null,
  status text not null default 'New',
  created_at timestamp with time zone not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamp with time zone not null default now()
);

-- Tightened grants:
-- Public (anon/authenticated) can only SELECT products and INSERT custom_orders.
-- Admin mutations (INSERT/UPDATE/DELETE products, SELECT/UPDATE custom_orders, upload images)
-- are performed server-side using SUPABASE_SERVICE_ROLE_KEY after verifying the admin_auth cookie.
grant usage on schema public to anon, authenticated, service_role;
revoke all on public.products from anon, authenticated;
grant select on public.products to anon, authenticated;
grant all on public.products to service_role;

revoke all on public.custom_orders from anon, authenticated;
grant insert on public.custom_orders to anon, authenticated;
grant all on public.custom_orders to service_role;

revoke all on public.orders from anon, authenticated;
grant select, insert on public.orders to anon, authenticated;
grant all on public.orders to service_role;

revoke all on public.contact_messages from anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant all on public.contact_messages to service_role;

revoke all on public.newsletter_subscribers from anon, authenticated;
grant insert on public.newsletter_subscribers to anon, authenticated;
grant all on public.newsletter_subscribers to service_role;

-- Enable Row Level Security
alter table public.products enable row level security;
alter table public.custom_orders enable row level security;
alter table public.orders enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Products policies: public SELECT only
drop policy if exists "Allow public read on products" on public.products;
create policy "Allow public read on products"
  on public.products for select
  using (true);

drop policy if exists "Allow public insert on products" on public.products;
drop policy if exists "Allow public update on products" on public.products;
drop policy if exists "Allow public delete on products" on public.products;

-- Custom orders policies: public INSERT only
drop policy if exists "Allow public read on custom_orders" on public.custom_orders;
drop policy if exists "Allow public insert on custom_orders" on public.custom_orders;
create policy "Allow public insert on custom_orders"
  on public.custom_orders for insert
  with check (true);

drop policy if exists "Allow public update on custom_orders" on public.custom_orders;

-- Orders policies: public read/insert for checkout & order tracking
drop policy if exists "Allow public read on orders" on public.orders;
create policy "Allow public read on orders"
  on public.orders for select
  using (true);

drop policy if exists "Allow public insert on orders" on public.orders;
create policy "Allow public insert on orders"
  on public.orders for insert
  with check (true);

-- Contact messages policies: public INSERT only
drop policy if exists "Allow public insert on contact_messages" on public.contact_messages;
create policy "Allow public insert on contact_messages"
  on public.contact_messages for insert
  with check (true);

-- Newsletter subscribers policies: public INSERT only
drop policy if exists "Allow public insert on newsletter_subscribers" on public.newsletter_subscribers;
create policy "Allow public insert on newsletter_subscribers"
  on public.newsletter_subscribers for insert
  with check (true);

-- Storage bucket for product images: public SELECT only; uploads go through /api/admin/upload
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Allow public read on product-images" on storage.objects;
create policy "Allow public read on product-images"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "Allow anon upload to product-images" on storage.objects;
