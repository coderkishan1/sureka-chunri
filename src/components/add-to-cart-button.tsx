"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart-provider";

type Props = {
  product: {
    slug: string;
    name: string;
    categorySlug: string;
    sizeLabel: string;
    pricePaise: number | null;
  };
  variant?: "solid" | "outline" | "gold";
  label?: string;
  className?: string;
};

export function AddToCartButton({
  product,
  variant = "solid",
  label,
  className,
}: Props) {
  const { add, has } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const inCart = has(product.slug);

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition";
  const styles =
    variant === "solid"
      ? "bg-maroon text-cream hover:bg-maroon-deep"
      : variant === "gold"
        ? "bg-gold text-maroon-deep hover:bg-gold-soft"
        : "border border-maroon/25 bg-white text-maroon-deep hover:border-maroon hover:bg-cream-deep";

  return (
    <button
      type="button"
      onClick={() => {
        add(product, 1);
        setJustAdded(true);
        if (timer.current) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setJustAdded(false), 1600);
      }}
      className={`${base} ${styles} ${className ?? "w-full"}`}
    >
      <span aria-hidden>{justAdded ? "✓" : "🛒"}</span>
      {justAdded ? "Added to cart" : (label ?? (inCart ? "Add another" : "Add to Cart"))}
    </button>
  );
}
