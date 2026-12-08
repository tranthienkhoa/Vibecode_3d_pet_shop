-- Run this SQL in your Supabase SQL Editor to create tables, grants, and RLS policies for 3D Pet Shop.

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

-- Ensure anon and authenticated roles have table privileges
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.products to anon, authenticated;
grant select, insert, update on public.custom_orders to anon, authenticated;

-- Enable Row Level Security
alter table public.products enable row level security;
alter table public.custom_orders enable row level security;

-- Products policies
drop policy if exists "Allow public read on products" on public.products;
create policy "Allow public read on products"
  on public.products for select
  using (true);

drop policy if exists "Allow public insert on products" on public.products;
create policy "Allow public insert on products"
  on public.products for insert
  with check (true);

drop policy if exists "Allow public update on products" on public.products;
create policy "Allow public update on products"
  on public.products for update
  using (true)
  with check (true);

drop policy if exists "Allow public delete on products" on public.products;
create policy "Allow public delete on products"
  on public.products for delete
  using (true);

-- Custom orders policies
drop policy if exists "Allow public read on custom_orders" on public.custom_orders;
create policy "Allow public read on custom_orders"
  on public.custom_orders for select
  using (true);

drop policy if exists "Allow public insert on custom_orders" on public.custom_orders;
create policy "Allow public insert on custom_orders"
  on public.custom_orders for insert
  with check (true);

drop policy if exists "Allow public update on custom_orders" on public.custom_orders;
create policy "Allow public update on custom_orders"
  on public.custom_orders for update
  using (true)
  with check (true);

-- Storage bucket for product images (public read, anon upload for testing; tighten before launch)
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Allow public read on product-images" on storage.objects;
create policy "Allow public read on product-images"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "Allow anon upload to product-images" on storage.objects;
create policy "Allow anon upload to product-images"
  on storage.objects for insert
  with check (bucket_id = 'product-images');
