"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { updateOrderStatus } from "@/app/(app)/chef/actions";
import type { OrderStatus } from "@/lib/types";

const NEXT_ACTIONS: Record<
  OrderStatus,
  { label: string; to: OrderStatus; variant?: "default" | "outline" | "destructive" }[]
> = {
  placed: [
    { label: "Accept order", to: "accepted" },
    { label: "Decline", to: "cancelled", variant: "destructive" },
  ],
  accepted: [{ label: "Out for delivery", to: "out_for_delivery" }],
  out_for_delivery: [{ label: "Mark delivered", to: "delivered" }],
  delivered: [],
  cancelled: [],
};

export function OrderStatusControls({
  orderId,
  status,
}: {
  orderId: string;
  status: OrderStatus;
}) {
  const [pending, startTransition] = useTransition();
  const actions = NEXT_ACTIONS[status];

  if (actions.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action) => (
        <Button
          key={action.to}
          size="sm"
          variant={action.variant ?? "default"}
          disabled={pending}
          onClick={() =>
            startTransition(() => updateOrderStatus(orderId, action.to))
          }
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}
