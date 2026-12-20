import type { Metadata } from "next";
import { CartClient } from "@/components/cart-client";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cart & Checkout",
  description:
    "Review your Sureka Chunri cart, add your Katihar delivery details and confirm the order on WhatsApp.",
};

export default async function CartPage() {
  const settings = await getSettings();
  return <CartClient settings={settings} />;
}
