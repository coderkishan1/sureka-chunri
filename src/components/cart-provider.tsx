"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { computeTotals, type CartLine, type CartTotals } from "@/lib/cart";

type CartContextValue = CartTotals & {
  lines: CartLine[];
  hydrated: boolean;
  lastAdded: string | null;
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  has: (slug: string) => boolean;
};

const STORAGE_KEY = "sureka-chunri-cart-v1";

const CartContext = createContext<CartContextValue | null>(null);

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.slug === "string" &&
    typeof line.name === "string" &&
    typeof line.qty === "number" &&
    (line.pricePaise === null || typeof line.pricePaise === "number")
  );
}

export function CartProvider({
  children,
  deliveryChargePaise,
}: {
  children: ReactNode;
  deliveryChargePaise: number;
}) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setLines(
            parsed.filter(isCartLine).map((line) => ({
              ...line,
              qty: Math.max(1, Math.min(99, Math.round(line.qty))),
            })),
          );
        }
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // storage may be unavailable
    }
  }, [lines, hydrated]);

  useEffect(() => {
    if (!lastAdded) return;
    const timer = window.setTimeout(() => setLastAdded(null), 2000);
    return () => window.clearTimeout(timer);
  }, [lastAdded]);

  const add = useCallback((line: Omit<CartLine, "qty">, qty = 1) => {
    setLines((current) => {
      const existing = current.find((item) => item.slug === line.slug);
      if (existing) {
        return current.map((item) =>
          item.slug === line.slug
            ? { ...item, qty: Math.min(99, item.qty + qty) }
            : item,
        );
      }
      return [...current, { ...line, qty: Math.min(99, Math.max(1, qty)) }];
    });
    setLastAdded(line.slug);
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((current) =>
      current.map((item) =>
        item.slug === slug
          ? { ...item, qty: Math.max(1, Math.min(99, Math.round(qty))) }
          : item,
      ),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const totals = computeTotals(lines, deliveryChargePaise);
    return {
      ...totals,
      lines,
      hydrated,
      lastAdded,
      add,
      setQty,
      remove,
      clear,
      has: (slug: string) => lines.some((line) => line.slug === slug),
    };
  }, [lines, hydrated, lastAdded, deliveryChargePaise, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}
