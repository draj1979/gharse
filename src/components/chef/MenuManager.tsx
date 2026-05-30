"use client";

import { useActionState, useEffect, useRef, useTransition } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { VegDot } from "@/components/app/VegDot";
import { formatINR } from "@/lib/format";
import {
  addMenuItem,
  setItemAvailability,
  type ChefActionState,
} from "@/app/(app)/chef/actions";
import type { MenuItem } from "@/lib/types";

const initial: ChefActionState = { ok: false };

export function MenuManager({ items }: { items: MenuItem[] }) {
  const [state, action, pending] = useActionState(addMenuItem, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const [toggling, startToggle] = useTransition();

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <div className="space-y-8">
      <form
        ref={formRef}
        action={action}
        className="space-y-4 rounded-2xl border border-paper-border bg-card p-5"
      >
        <h2 className="font-display text-lg text-ink">Add a dish</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="name">Dish name</Label>
            <Input id="name" name="name" placeholder="e.g. Veg Thali" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="price">Price (₹)</Label>
            <Input
              id="price"
              name="price"
              type="number"
              min="0"
              step="1"
              placeholder="140"
              required
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            name="description"
            placeholder="What's in it?"
          />
        </div>
        <label className="flex w-fit items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            name="is_veg"
            defaultChecked
            className="size-4 accent-leaf"
          />
          Vegetarian
        </label>
        {state.error && (
          <p className="text-sm text-destructive">{state.error}</p>
        )}
        <Button type="submit" disabled={pending}>
          <Plus /> {pending ? "Adding…" : "Add dish"}
        </Button>
      </form>

      <div>
        <h2 className="mb-3 font-display text-lg text-ink">
          Your menu ({items.length})
        </h2>
        {items.length === 0 ? (
          <p className="text-ink-soft">No dishes yet. Add your first above.</p>
        ) : (
          <ul className="divide-y divide-paper-border rounded-2xl border border-paper-border bg-card px-5">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 py-4">
                <VegDot veg={item.is_veg} />
                <div className="flex-1">
                  <p
                    className={`font-medium ${item.available ? "text-ink" : "text-ink-soft line-through"}`}
                  >
                    {item.name}
                  </p>
                  {item.description && (
                    <p className="text-sm text-ink-soft">{item.description}</p>
                  )}
                </div>
                <span className="text-sm font-medium tabular-nums text-ink">
                  {formatINR(item.price)}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={toggling}
                  onClick={() =>
                    startToggle(() =>
                      setItemAvailability(item.id, !item.available),
                    )
                  }
                >
                  {item.available ? "Hide" : "Show"}
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
