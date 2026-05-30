"use server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { MenuItem } from "@/lib/types";

export type PlaceOrderInput = {
  items: { itemId: string; qty: number }[];
  address: string;
  phone: string;
};

export type PlaceOrderResult =
  | { ok: true; orderId: string }
  | { ok: false; error: string };

export async function placeOrder(
  input: PlaceOrderInput,
): Promise<PlaceOrderResult> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: "Ordering isn't configured yet." };
  }

  const address = input.address?.trim();
  if (!address || address.length < 8) {
    return { ok: false, error: "Please enter a complete delivery address." };
  }
  if (!input.items?.length) {
    return { ok: false, error: "Your cart is empty." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Please sign in to place an order." };

  // Re-fetch authoritative prices/chef from the DB — never trust the client.
  const ids = input.items.map((i) => i.itemId);
  const { data: menuRows, error: menuErr } = await supabase
    .from("menu_items")
    .select("*")
    .in("id", ids)
    .eq("available", true);
  if (menuErr) return { ok: false, error: menuErr.message };

  const menu = (menuRows as MenuItem[]) ?? [];
  if (menu.length !== ids.length) {
    return { ok: false, error: "Some items are no longer available." };
  }

  const chefIds = new Set(menu.map((m) => m.chef_id));
  if (chefIds.size !== 1) {
    return { ok: false, error: "An order can only be from one chef." };
  }
  const chefId = menu[0].chef_id;

  const qtyById = new Map(input.items.map((i) => [i.itemId, i.qty]));
  let total = 0;
  const lineRows = menu.map((m) => {
    const qty = qtyById.get(m.id) ?? 0;
    total += m.price * qty;
    return {
      menu_item_id: m.id,
      name_at_order: m.name,
      price_at_order: m.price,
      qty,
    };
  });

  if (lineRows.some((l) => l.qty <= 0)) {
    return { ok: false, error: "Invalid quantity in cart." };
  }

  const { data: order, error: orderErr } = await supabase
    .from("orders")
    .insert({
      customer_id: user.id,
      chef_id: chefId,
      delivery_address: address,
      contact_phone: input.phone?.trim() || user.phone || null,
      total,
    })
    .select("id")
    .single();
  if (orderErr || !order) {
    return { ok: false, error: orderErr?.message ?? "Could not create order." };
  }

  const { error: itemsErr } = await supabase
    .from("order_items")
    .insert(lineRows.map((l) => ({ ...l, order_id: order.id })));
  if (itemsErr) {
    // Roll back the orphaned order so the user can retry cleanly.
    await supabase.from("orders").delete().eq("id", order.id);
    return { ok: false, error: itemsErr.message };
  }

  return { ok: true, orderId: order.id as string };
}
