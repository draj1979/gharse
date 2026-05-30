"use client";

import { Plus, Minus } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { VegDot } from "@/components/app/VegDot";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";
import type { MenuItem } from "@/lib/types";

export function MenuList({ items }: { items: MenuItem[] }) {
  const { lines, add, setQty } = useCart();

  return (
    <ul className="divide-y divide-paper-border">
      {items.map((item) => {
        const inCart = lines.find((l) => l.itemId === item.id);
        return (
          <li key={item.id} className="flex items-start gap-4 py-5">
            <VegDot veg={item.is_veg} />
            <div className="flex-1">
              <h3 className="font-medium text-ink">{item.name}</h3>
              {item.description && (
                <p className="mt-0.5 text-sm text-ink-soft">
                  {item.description}
                </p>
              )}
              <p className="mt-1.5 text-sm font-medium text-ink">
                {formatINR(item.price)}
              </p>
            </div>
            {inCart ? (
              <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Decrease quantity"
                  onClick={() => setQty(item.id, inCart.qty - 1)}
                >
                  <Minus />
                </Button>
                <span className="w-5 text-center text-sm font-medium tabular-nums">
                  {inCart.qty}
                </span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Increase quantity"
                  onClick={() => setQty(item.id, inCart.qty + 1)}
                >
                  <Plus />
                </Button>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  add({
                    itemId: item.id,
                    chefId: item.chef_id,
                    name: item.name,
                    price: item.price,
                    isVeg: item.is_veg,
                  })
                }
              >
                <Plus /> Add
              </Button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
