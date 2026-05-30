"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { OrderStatus } from "@/lib/types";

export type ChefActionState = { ok: boolean; error?: string };

const VALID_STATUSES: OrderStatus[] = [
  "placed",
  "accepted",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

async function requireChef() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, chef: null as null, error: "Not signed in." };
  const { data: chef } = await supabase
    .from("chefs")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();
  return { supabase, chef: (chef as { id: string } | null) ?? null };
}

export async function createChefProfile(
  _prev: ChefActionState,
  formData: FormData,
): Promise<ChefActionState> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: "Backend isn't configured yet." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Please sign in first." };

  const kitchen_name = String(formData.get("kitchen_name") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const area = String(formData.get("area") ?? "").trim();
  const bio = String(formData.get("bio") ?? "").trim() || null;
  const is_veg_only = formData.get("is_veg_only") === "on";

  if (!kitchen_name || !name || !city || !area) {
    return { ok: false, error: "Please fill in all required fields." };
  }

  const { error } = await supabase.from("chefs").insert({
    user_id: user.id,
    name,
    kitchen_name,
    city,
    area,
    bio,
    is_veg_only,
  });
  if (error) return { ok: false, error: error.message };

  revalidatePath("/chef");
  redirect("/chef");
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  if (!VALID_STATUSES.includes(status)) return;
  const { supabase, chef } = await requireChef();
  if (!chef) return;
  // RLS additionally scopes this to the chef's own orders.
  await supabase.from("orders").update({ status }).eq("id", orderId);
  revalidatePath("/chef");
  revalidatePath("/orders");
}

export async function addMenuItem(
  _prev: ChefActionState,
  formData: FormData,
): Promise<ChefActionState> {
  const { supabase, chef } = await requireChef();
  if (!chef) return { ok: false, error: "Only chefs can add dishes." };

  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim() || null;
  const price = Number(formData.get("price"));
  const is_veg = formData.get("is_veg") !== "off";

  if (!name) return { ok: false, error: "Dish name is required." };
  if (!Number.isFinite(price) || price < 0) {
    return { ok: false, error: "Enter a valid price." };
  }

  const { error } = await supabase.from("menu_items").insert({
    chef_id: chef.id,
    name,
    description,
    price: Math.round(price),
    is_veg,
  });
  if (error) return { ok: false, error: error.message };

  revalidatePath("/chef/menu");
  return { ok: true };
}

export async function setItemAvailability(itemId: string, available: boolean) {
  const { supabase, chef } = await requireChef();
  if (!chef) return;
  await supabase.from("menu_items").update({ available }).eq("id", itemId);
  revalidatePath("/chef/menu");
}
