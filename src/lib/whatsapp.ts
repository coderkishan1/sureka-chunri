import type { OrderItem, Product } from "@/db/schema";
import { formatINR } from "@/lib/format";

export function normalizePhone(phone: string) {
  return phone.replace(/[^0-9]/g, "");
}

export function whatsappUrl(message: string, phone: string) {
  return `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(message)}`;
}

type OrderMessageInput = {
  reference: string;
  items: OrderItem[];
  subtotalPaise: number;
  deliveryPaise: number;
  totalPaise: number;
  pricePending: boolean;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  notes?: string | null;
  shopName: string;
  deliveryArea: string;
  returnsPolicy: string;
};

export function buildOrderMessage(input: OrderMessageInput) {
  const lines: string[] = [];
  lines.push(`*New Order — ${input.shopName}*`);
  lines.push(`Order Ref: ${input.reference}`);
  lines.push("");
  lines.push("*Items*");
  for (const item of input.items) {
    const size = item.sizeLabel ? ` (${item.sizeLabel})` : "";
    const price = item.pricePaise === null ? "Price to be confirmed" : formatINR(item.pricePaise);
    lines.push(`• ${item.qty} × ${item.name}${size} — ${price}`);
  }
  lines.push("");
  lines.push(`*Subtotal:* ${input.pricePending ? "To be confirmed" : formatINR(input.subtotalPaise)}`);
  lines.push(`*Delivery (${input.deliveryArea}):* ${formatINR(input.deliveryPaise)}`);
  lines.push(
    `*Total:* ${input.pricePending ? "To be confirmed on call" : formatINR(input.totalPaise)}`,
  );
  if (input.pricePending) {
    lines.push("_Some items have no fixed price yet — please confirm on WhatsApp._");
  }
  lines.push("");
  lines.push("*Customer*");
  lines.push(`Name: ${input.customerName}`);
  lines.push(`Mobile: ${input.phone}`);
  lines.push(`Address: ${input.address}`);
  lines.push(`Payment: ${input.paymentMethod}`);
  if (input.notes) lines.push(`Notes: ${input.notes}`);
  lines.push("");
  lines.push(`Return / exchange: ${input.returnsPolicy}`);
  return lines.join("\n");
}

export function buildProductMessage(
  product: Pick<Product, "name" | "categorySlug" | "sizeLabel" | "pricePaise">,
  shopName: string,
) {
  const price =
    product.pricePaise === null ? "Price to be confirmed" : formatINR(product.pricePaise);
  return [
    `Hello ${shopName}, I am interested in this product:`,
    "",
    `• ${product.name}`,
    product.sizeLabel ? `Size / pack: ${product.sizeLabel}` : null,
    `Category: ${product.categorySlug}`,
    `Price: ${price}`,
    "",
    "Please share availability and delivery details. Thank you!",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}
