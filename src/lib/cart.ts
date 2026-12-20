export type CartLine = {
  slug: string;
  name: string;
  categorySlug: string;
  sizeLabel: string;
  pricePaise: number | null;
  qty: number;
};

export type CartTotals = {
  count: number;
  subtotalPaise: number;
  deliveryPaise: number;
  totalPaise: number;
  pricePending: boolean;
  pricedCount: number;
};

export function computeTotals(lines: CartLine[], deliveryChargePaise: number): CartTotals {
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotalPaise = lines.reduce(
    (sum, line) => sum + (line.pricePaise ?? 0) * line.qty,
    0,
  );
  const pricePending = lines.some((line) => line.pricePaise === null);
  const deliveryPaise = count > 0 ? deliveryChargePaise : 0;
  return {
    count,
    subtotalPaise,
    deliveryPaise,
    totalPaise: subtotalPaise + deliveryPaise,
    pricePending,
    pricedCount: lines.filter((line) => line.pricePaise !== null).length,
  };
}

export function toOrderItems(lines: CartLine[]) {
  return lines.map((line) => ({
    slug: line.slug,
    name: line.name,
    categorySlug: line.categorySlug,
    sizeLabel: line.sizeLabel,
    qty: line.qty,
    pricePaise: line.pricePaise,
  }));
}
