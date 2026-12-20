"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { formatINR } from "@/lib/format";
import type { ShopSettings } from "@/lib/settings";

export function CartDock({ settings }: { settings: ShopSettings }) {
  const { count, subtotalPaise, pricePending, hydrated } = useCart();

  if (!hydrated || count === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-gold/40 bg-maroon-deep/95 px-4 py-3 text-cream shadow-lift backdrop-blur">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold text-sm font-bold text-maroon-deep">
          {count}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">
            {count} item{count === 1 ? "" : "s"} in your cart
          </p>
          <p className="text-xs text-cream/70">
            {pricePending ? "Subtotal to be confirmed" : `Subtotal ${formatINR(subtotalPaise)}`} ·
            Delivery ₹{Math.round(settings.deliveryChargePaise / 100)} ({settings.deliveryArea})
          </p>
        </div>
        <Link
          href="/cart"
          className="rounded-full bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wide text-maroon-deep transition hover:bg-cream"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
