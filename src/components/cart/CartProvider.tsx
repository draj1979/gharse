"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartLine } from "@/lib/types";

const STORAGE_KEY = "gharse_cart_v1";

type CartContextValue = {
  lines: CartLine[];
  chefId: string | null;
  count: number;
  total: number;
  add: (line: Omit<CartLine, "qty">) => void;
  setQty: (itemId: string, qty: number) => void;
  remove: (itemId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const chefId = lines[0]?.chefId ?? null;

  const add = useCallback((line: Omit<CartLine, "qty">) => {
    setLines((prev) => {
      // Single-chef cart: switching chefs starts a fresh cart.
      if (prev.length > 0 && prev[0].chefId !== line.chefId) {
        return [{ ...line, qty: 1 }];
      }
      const existing = prev.find((l) => l.itemId === line.itemId);
      if (existing) {
        return prev.map((l) =>
          l.itemId === line.itemId ? { ...l, qty: l.qty + 1 } : l,
        );
      }
      return [...prev, { ...line, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((itemId: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.itemId !== itemId)
        : prev.map((l) => (l.itemId === itemId ? { ...l, qty } : l)),
    );
  }, []);

  const remove = useCallback((itemId: string) => {
    setLines((prev) => prev.filter((l) => l.itemId !== itemId));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const { count, total } = useMemo(
    () => ({
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.price, 0),
    }),
    [lines],
  );

  const value = useMemo(
    () => ({ lines, chefId, count, total, add, setQty, remove, clear }),
    [lines, chefId, count, total, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
