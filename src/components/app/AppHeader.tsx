"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { signOut } from "@/app/(app)/login/actions";

export function AppHeader({ signedIn }: { signedIn: boolean }) {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-paper-border/60 bg-cream/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-10">
        <Link href="/order" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-cream shadow-sm">
            <span className="translate-y-[1px] font-display text-lg font-semibold leading-none">
              g
            </span>
          </div>
          <span className="font-display text-xl tracking-tight text-ink">
            GharSe
          </span>
        </Link>

        <nav className="flex items-center gap-5 text-sm text-ink-soft">
          <Link href="/order" className="transition hover:text-ink">
            Browse
          </Link>
          {signedIn && (
            <Link href="/orders" className="transition hover:text-ink">
              My orders
            </Link>
          )}
          <Link href="/chef" className="transition hover:text-ink">
            Kitchen
          </Link>
          <Link
            href="/cart"
            className="relative flex items-center gap-1.5 transition hover:text-ink"
          >
            <ShoppingBag className="size-4" />
            <span>Cart</span>
            {count > 0 && (
              <span className="absolute -right-3 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-saffron px-1 text-[10px] font-semibold text-cream">
                {count}
              </span>
            )}
          </Link>
          {signedIn ? (
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-full bg-cream-deep px-3 py-1.5 text-ink transition hover:bg-paper-border"
              >
                Sign out
              </button>
            </form>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-ink px-4 py-1.5 text-cream transition hover:bg-ink/90"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
