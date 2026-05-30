import Link from "next/link";
import type { Metadata } from "next";
import { getMyOrders } from "@/lib/queries";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";
import { DELIVERY_FEE } from "@/lib/constants";
import type { OrderStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "My orders — GharSe",
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  placed: "Order placed",
  accepted: "Chef accepted",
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

export default async function OrdersPage() {
  const orders = await getMyOrders();

  if (orders.length === 0) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-20 text-center">
        <h1 className="font-display text-2xl text-ink">No orders yet</h1>
        <p className="mt-2 text-ink-soft">
          Your past and ongoing orders will show up here.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/order">Browse chefs</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="flex-1 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-3xl text-ink">My orders</h1>

        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-paper-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg text-ink">
                    {order.chef?.kitchen_name ?? "Home chef"}
                  </p>
                  <p className="text-xs text-ink-soft">
                    {new Date(order.placed_at).toLocaleString("en-IN", {
                      day: "numeric",
                      month: "short",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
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

              <div className="mt-3 flex justify-between border-t border-paper-border pt-3 text-sm font-medium text-ink">
                <span>Total (incl. {formatINR(DELIVERY_FEE)} delivery)</span>
                <span className="tabular-nums">
                  {formatINR(order.total + DELIVERY_FEE)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
