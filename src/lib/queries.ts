import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Chef, MenuItem, Order, OrderItem } from "@/lib/types";

export async function getChefs(city?: string): Promise<Chef[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  let query = supabase
    .from("chefs")
    .select("*")
    .eq("active", true)
    .order("rating", { ascending: false });
  if (city) query = query.eq("city", city);
  const { data } = await query;
  return (data as Chef[]) ?? [];
}

export async function getChef(id: string): Promise<Chef | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("chefs")
    .select("*")
    .eq("id", id)
    .eq("active", true)
    .maybeSingle();
  return (data as Chef) ?? null;
}

export async function getMenu(chefId: string): Promise<MenuItem[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("menu_items")
    .select("*")
    .eq("chef_id", chefId)
    .eq("available", true)
    .order("price");
  return (data as MenuItem[]) ?? [];
}

export type OrderWithItems = Order & {
  chef: Pick<Chef, "kitchen_name" | "area"> | null;
  items: OrderItem[];
};

export async function getMyOrders(): Promise<OrderWithItems[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("orders")
    .select(
      "*, chef:chefs(kitchen_name, area), items:order_items(*)",
    )
    .order("placed_at", { ascending: false });
  return (data as OrderWithItems[]) ?? [];
}

// ── Chef-side queries ──────────────────────────────────────────

// The kitchen owned by the signed-in user (null if they're not a chef).
export async function getMyChef(): Promise<Chef | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("chefs")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();
  return (data as Chef) ?? null;
}

// All orders for a kitchen (RLS already scopes to the owner).
export async function getChefOrders(chefId: string): Promise<OrderWithItems[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("orders")
    .select("*, chef:chefs(kitchen_name, area), items:order_items(*)")
    .eq("chef_id", chefId)
    .order("placed_at", { ascending: false });
  return (data as OrderWithItems[]) ?? [];
}

// All menu items for a kitchen including unavailable ones (owner view).
export async function getChefMenu(chefId: string): Promise<MenuItem[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("menu_items")
    .select("*")
    .eq("chef_id", chefId)
    .order("created_at");
  return (data as MenuItem[]) ?? [];
}
