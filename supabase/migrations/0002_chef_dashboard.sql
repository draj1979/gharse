-- Chef-side dashboard: link a chef (kitchen) to its owner auth user and add
-- the RLS policies that let a chef manage their kitchen, menu and orders.
-- Run this in the Supabase SQL editor after 0001_init.sql.

-- ── Link chefs → owner auth user ─────────────────────────────
alter table chefs
  add column if not exists user_id uuid references auth.users (id) on delete set null;

create unique index if not exists chefs_user_id_key
  on chefs (user_id) where user_id is not null;

-- ── chefs: owner can read (even when inactive), create, update ─
drop policy if exists "chefs_owner_select" on chefs;
create policy "chefs_owner_select" on chefs
  for select using (auth.uid() = user_id);

drop policy if exists "chefs_owner_insert" on chefs;
create policy "chefs_owner_insert" on chefs
  for insert with check (auth.uid() = user_id);

drop policy if exists "chefs_owner_update" on chefs;
create policy "chefs_owner_update" on chefs
  for update using (auth.uid() = user_id);

-- ── menu_items: owner full manage ────────────────────────────
drop policy if exists "menu_owner_select" on menu_items;
create policy "menu_owner_select" on menu_items
  for select using (
    exists (select 1 from chefs c
            where c.id = menu_items.chef_id and c.user_id = auth.uid())
  );

drop policy if exists "menu_owner_insert" on menu_items;
create policy "menu_owner_insert" on menu_items
  for insert with check (
    exists (select 1 from chefs c
            where c.id = menu_items.chef_id and c.user_id = auth.uid())
  );

drop policy if exists "menu_owner_update" on menu_items;
create policy "menu_owner_update" on menu_items
  for update using (
    exists (select 1 from chefs c
            where c.id = menu_items.chef_id and c.user_id = auth.uid())
  );

-- ── orders: chef can read & update orders for their kitchen ───
drop policy if exists "orders_chef_select" on orders;
create policy "orders_chef_select" on orders
  for select using (
    exists (select 1 from chefs c
            where c.id = orders.chef_id and c.user_id = auth.uid())
  );

drop policy if exists "orders_chef_update" on orders;
create policy "orders_chef_update" on orders
  for update using (
    exists (select 1 from chefs c
            where c.id = orders.chef_id and c.user_id = auth.uid())
  );

-- ── order_items: chef can read items for their kitchen's orders ─
drop policy if exists "order_items_chef_select" on order_items;
create policy "order_items_chef_select" on order_items
  for select using (
    exists (select 1 from orders o
            join chefs c on c.id = o.chef_id
            where o.id = order_items.order_id and c.user_id = auth.uid())
  );
