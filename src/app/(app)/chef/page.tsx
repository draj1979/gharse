import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getMyChef, getChefOrders } from "@/lib/queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ChefNav } from "@/components/chef/ChefNav";
import { OrderStatusControls } from "@/components/chef/OrderStatusControls";
import { SetupNotice } from "@/components/app/SetupNotice";
import { formatINR } from "@/lib/format";
import { DELIVERY_FEE } from "@/lib/constants";
import type { OrderStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Kitchen dashboard — GharSe",
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  placed: "New",
  accepted: "Accepted",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const STATUS_STYLES: Record<OrderStatus, string> = {
  placed: "bg-spice/15 text-spice",
  accepted: "bg-saffron/15 text-saffron-deep",
  out_for_delivery: "bg-saffron/20 text-saffron-deep",
  delivered: "bg-leaf/15 text-leaf",
  cancelled: "bg-destructive/10 text-destructive",
};

export default async function ChefDashboard() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <SetupNotice />
      </main>
    );
  }

  const chef = await getMyChef();
  if (!chef) redirect("/chef/onboarding");

  const orders = await getChefOrders(chef.id);
  const active = orders.filter(
    (o) => o.status !== "delivered" && o.status !== "cancelled",
  );
  const past = orders.filter(
    (o) => o.status === "delivered" || o.status === "cancelled",
  );

  return (
    <main className="flex-1 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl text-ink">{chef.kitchen_name}</h1>
            <p className="text-ink-soft">
              {chef.area}, {chef.city}
              {!chef.active && " · hidden from customers"}
            </p>
          </div>
          <ChefNav />
        </div>

        <h2 className="mt-8 font-display text-xl text-ink">
          Active orders ({active.length})
        </h2>
        {active.length === 0 ? (
          <p className="mt-3 text-ink-soft">No active orders right now.</p>
        ) : (
          <div className="mt-4 space-y-4">
            {active.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-paper-border bg-card p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-ink-soft">
                      {new Date(order.placed_at).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </p>
                    <p className="mt-0.5 text-sm text-ink">
                      {order.delivery_address}
                    </p>
                    {order.contact_phone && (
                      <p className="text-sm text-ink-soft">
                        {order.contact_phone}
                      </p>
                    )}
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[order.status]}`}
                  >
                    {STATUS_LABELS[order.status]}
                  </span>
                </div>

                <ul className="mt-3 space-y-1 text-sm text-ink-soft">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between">
                      <span>
                        {item.qty} × {item.name_at_order}
                      </span>
                      <span className="tabular-nums">
                        {formatINR(item.price_at_order * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center justify-between border-t border-paper-border pt-3">
                  <span className="text-sm font-medium text-ink">
                    {formatINR(order.total + DELIVERY_FEE)}
                  </span>
                  <OrderStatusControls
                    orderId={order.id}
                    status={order.status}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {past.length > 0 && (
          <>
            <h2 className="mt-10 font-display text-xl text-ink">
              Past orders ({past.length})
            </h2>
            <div className="mt-4 space-y-2">
              {past.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-xl border border-paper-border bg-card px-4 py-3 text-sm"
                >
                  <span className="text-ink-soft">
                    {new Date(order.placed_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}{" "}
                    · {order.items.reduce((n, i) => n + i.qty, 0)} items
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[order.status]}`}
                  >
                    {STATUS_LABELS[order.status]}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
