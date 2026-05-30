-- GharSe customer-ordering MVP schema
-- Run this in the Supabase SQL editor (or `supabase db push`).

-- ── Extensions ───────────────────────────────────────────────
create extension if not exists "pgcrypto";

-- ── Enums ────────────────────────────────────────────────────
do $$ begin
  create type order_status as enum (
    'placed', 'accepted', 'out_for_delivery', 'delivered', 'cancelled'
  );
exception when duplicate_object then null; end $$;

-- ── Tables ───────────────────────────────────────────────────

create table if not exists profiles (
  id              uuid primary key references auth.users (id) on delete cascade,
  full_name       text,
  phone           text,
  default_address text,
  created_at      timestamptz not null default now()
);

create table if not exists chefs (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  kitchen_name text not null,
  city        text not null,
  area        text not null,
  bio         text,
  avatar_url  text,
  is_veg_only boolean not null default false,
  rating      numeric(2,1) not null default 4.5,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists menu_items (
  id          uuid primary key default gen_random_uuid(),
  chef_id     uuid not null references chefs (id) on delete cascade,
  name        text not null,
  description text,
  price       integer not null check (price >= 0),  -- whole rupees
  is_veg      boolean not null default true,
  image_url   text,
  available   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists orders (
  id               uuid primary key default gen_random_uuid(),
  customer_id      uuid not null references auth.users (id) on delete cascade,
  chef_id          uuid not null references chefs (id) on delete restrict,
  status           order_status not null default 'placed',
  delivery_address text not null,
  contact_phone    text,
  total            integer not null check (total >= 0),
  placed_at        timestamptz not null default now()
);

create table if not exists order_items (
  id             uuid primary key default gen_random_uuid(),
  order_id       uuid not null references orders (id) on delete cascade,
  menu_item_id   uuid not null references menu_items (id) on delete restrict,
  name_at_order  text not null,
  price_at_order integer not null check (price_at_order >= 0),
  qty            integer not null check (qty > 0)
);

create index if not exists menu_items_chef_id_idx on menu_items (chef_id);
create index if not exists orders_customer_id_idx on orders (customer_id);
create index if not exists order_items_order_id_idx on order_items (order_id);

-- ── Auto-create a profile row when a user signs up ───────────
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, phone)
  values (new.id, new.phone)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ── Row Level Security ───────────────────────────────────────
alter table profiles    enable row level security;
alter table chefs       enable row level security;
alter table menu_items  enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;

-- profiles: owner-only
drop policy if exists "profiles_select_own" on profiles;
create policy "profiles_select_own" on profiles
  for select using (auth.uid() = id);
drop policy if exists "profiles_upsert_own" on profiles;
create policy "profiles_upsert_own" on profiles
  for insert with check (auth.uid() = id);
drop policy if exists "profiles_update_own" on profiles;
create policy "profiles_update_own" on profiles
  for update using (auth.uid() = id);

-- chefs + menu_items: public read of active/available rows
drop policy if exists "chefs_public_read" on chefs;
create policy "chefs_public_read" on chefs
  for select using (active = true);
drop policy if exists "menu_items_public_read" on menu_items;
create policy "menu_items_public_read" on menu_items
  for select using (available = true);

-- orders: owner-only
drop policy if exists "orders_select_own" on orders;
create policy "orders_select_own" on orders
  for select using (auth.uid() = customer_id);
drop policy if exists "orders_insert_own" on orders;
create policy "orders_insert_own" on orders
  for insert with check (auth.uid() = customer_id);
drop policy if exists "orders_cancel_own" on orders;
create policy "orders_cancel_own" on orders
  for update using (auth.uid() = customer_id);

-- order_items: visible/insertable only via an order the user owns
drop policy if exists "order_items_select_own" on order_items;
create policy "order_items_select_own" on order_items
  for select using (
    exists (select 1 from orders o
            where o.id = order_items.order_id
              and o.customer_id = auth.uid())
  );
drop policy if exists "order_items_insert_own" on order_items;
create policy "order_items_insert_own" on order_items
  for insert with check (
    exists (select 1 from orders o
            where o.id = order_items.order_id
              and o.customer_id = auth.uid())
  );

-- ── Seed data (Bangalore home chefs) ─────────────────────────
insert into chefs (id, name, kitchen_name, city, area, bio, is_veg_only, rating) values
  ('11111111-1111-1111-1111-111111111111', 'Lakshmi Iyer',  'Amma''s Kitchen',   'Bangalore', 'Indiranagar', 'Authentic Tamil Brahmin home cooking — sambar, rasam, and filter coffee like your paati made.', true,  4.8),
  ('22222222-2222-2222-2222-222222222222', 'Farida Begum',   'Dastarkhwan',       'Bangalore', 'Frazer Town',  'Slow-cooked Hyderabadi biryani and kebabs from a family recipe.', false, 4.7),
  ('33333333-3333-3333-3333-333333333333', 'Manjula Devi',   'Ghar Ka Swaad',     'Bangalore', 'Koramangala',  'Simple North Indian thalis — dal, sabzi, roti, made fresh every morning.', true,  4.6)
on conflict (id) do nothing;

insert into menu_items (chef_id, name, description, price, is_veg) values
  ('11111111-1111-1111-1111-111111111111', 'South Indian Veg Thali', 'Rice, sambar, rasam, two vegetables, curd, papad & pickle.', 140, true),
  ('11111111-1111-1111-1111-111111111111', 'Curd Rice Box',          'Comforting curd rice with tempering, served with pickle.',   90,  true),
  ('11111111-1111-1111-1111-111111111111', 'Filter Coffee',          'Strong South Indian filter coffee.',                         40,  true),
  ('22222222-2222-2222-2222-222222222222', 'Chicken Dum Biryani',    'Hyderabadi dum biryani with raita and mirchi ka salan.',     220, false),
  ('22222222-2222-2222-2222-222222222222', 'Veg Biryani',            'Fragrant veg dum biryani with raita.',                       160, true),
  ('22222222-2222-2222-2222-222222222222', 'Seekh Kebab (4 pc)',     'Char-grilled minced mutton seekh kebabs.',                   180, false),
  ('33333333-3333-3333-3333-333333333333', 'North Indian Thali',     'Dal, seasonal sabzi, 3 rotis, rice, salad & sweet.',         150, true),
  ('33333333-3333-3333-3333-333333333333', 'Rajma Chawal',           'Home-style rajma with steamed rice.',                        120, true),
  ('33333333-3333-3333-3333-333333333333', 'Aloo Paratha (2 pc)',    'Stuffed aloo parathas with curd and butter.',                100, true)
on conflict do nothing;
