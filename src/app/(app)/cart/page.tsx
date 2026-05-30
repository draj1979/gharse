"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { VegDot } from "@/components/app/VegDot";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatINR } from "@/lib/format";
import { DELIVERY_FEE } from "@/lib/constants";
import { placeOrder } from "./actions";

export default function CartPage() {
  const { lines, total, setQty, remove, clear } = useCart();
  const router = useRouter();
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handlePlaceOrder() {
    setError(null);
    setSubmitting(true);
    const res = await placeOrder({
      items: lines.map((l) => ({ itemId: l.itemId, qty: l.qty })),
      address,
      phone,
    });
    setSubmitting(false);
    if (res.ok) {
      clear();
      router.push("/orders");
    } else {
      setError(res.error);
    }
  }

  if (lines.length === 0) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-20 text-center">
        <h1 className="font-display text-2xl text-ink">Your cart is empty</h1>
        <p className="mt-2 text-ink-soft">Find a home chef to get started.</p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/order">Browse chefs</Link>
        </Button>
      </main>
    );
  }

  const grandTotal = total + DELIVERY_FEE;

  return (
    <main className="flex-1 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-3xl text-ink">Your order</h1>

        <ul className="mt-6 divide-y divide-paper-border rounded-2xl border border-paper-border bg-card px-5">
          {lines.map((line) => (
            <li key={line.itemId} className="flex items-center gap-4 py-4">
              <VegDot veg={line.isVeg} />
              <div className="flex-1">
                <p className="font-medium text-ink">{line.name}</p>
                <p className="text-sm text-ink-soft">
                  {formatINR(line.price)} each
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border px-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Decrease quantity"
                  onClick={() => setQty(line.itemId, line.qty - 1)}
                >
                  <Minus />
                </Button>
                <span className="w-5 text-center text-sm font-medium tabular-nums">
                  {line.qty}
                </span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Increase quantity"
                  onClick={() => setQty(line.itemId, line.qty + 1)}
                >
                  <Plus />
                </Button>
              </div>
              <span className="w-16 text-right text-sm font-medium tabular-nums text-ink">
                {formatINR(line.price * line.qty)}
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Remove item"
                onClick={() => remove(line.itemId)}
              >
                <Trash2 />
              </Button>
            </li>
          ))}
        </ul>

        <div className="mt-6 space-y-4 rounded-2xl border border-paper-border bg-card p-5">
          <div className="space-y-1.5">
            <Label htmlFor="address">Delivery address</Label>
            <Input
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Flat / building, street, area, landmark"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">Contact number (optional)</Label>
            <Input
              id="phone"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Defaults to your account number"
            />
          </div>
        </div>

        <div className="mt-6 space-y-2 rounded-2xl border border-paper-border bg-card p-5 text-sm">
          <div className="flex justify-between text-ink-soft">
            <span>Item total</span>
            <span className="tabular-nums">{formatINR(total)}</span>
          </div>
          <div className="flex justify-between text-ink-soft">
            <span>Delivery fee</span>
            <span className="tabular-nums">{formatINR(DELIVERY_FEE)}</span>
          </div>
          <div className="flex justify-between border-t border-paper-border pt-2 font-semibold text-ink">
            <span>To pay</span>
            <span className="tabular-nums">{formatINR(grandTotal)}</span>
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-destructive">{error}</p>}

        <Button
          size="lg"
          className="mt-6 w-full"
          onClick={handlePlaceOrder}
          disabled={submitting}
        >
          {submitting ? "Placing order…" : `Place order · ${formatINR(grandTotal)}`}
        </Button>
        <p className="mt-3 text-center text-xs text-ink-soft">
          Pay on delivery. You&apos;ll get order updates here.
        </p>
      </div>
    </main>
  );
}
