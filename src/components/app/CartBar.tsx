"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { formatINR } from "@/lib/format";

export function CartBar() {
  const { count, total } = useCart();
  const pathname = usePathname();

  if (count === 0 || pathname === "/cart") return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-5 pb-5">
      <Link
        href="/cart"
        className="pointer-events-auto flex w-full max-w-md items-center justify-between rounded-full bg-ink px-5 py-3 text-cream shadow-lg transition hover:bg-ink/90"
      >
        <span className="flex items-center gap-2 text-sm font-medium">
          <ShoppingBag className="size-4" />
          {count} {count === 1 ? "item" : "items"}
        </span>
        <span className="text-sm font-semibold">
          View cart · {formatINR(total)}
        </span>
      </Link>
    </div>
  );
}
