import { db } from "@/db";
import { settings as settingsTable } from "@/db/schema";

export type ShopSettings = {
  shopName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  deliveryArea: string;
  deliveryChargePaise: number;
  minOrderQty: number;
  upiId: string;
  upiQr: string;
  mapQuery: string;
  returnsPolicy: string;
  announcement: string;
};

export const defaultSettings: ShopSettings = {
  shopName: "Sureka Chunri",
  tagline: "Your Trusted Destination for Puja & Devotional Essentials.",
  address: "Chaurasiya Complex, Mangal Bazar, Katihar, Bihar – 854105",
  phone: "+91 7903263330",
  whatsapp: "917903263330",
  hours: "11:00 AM – 10:00 PM (all days)",
  deliveryArea: "Katihar only",
  deliveryChargePaise: 5000,
  minOrderQty: 1,
  upiId: "",
  upiQr: "/images/upi-qr-placeholder.svg",
  mapQuery: "Sureka Chunri, Chaurasiya Complex, Mangal Bazar, Katihar, Bihar 854105",
  returnsPolicy:
    "Returns / exchange within 7 days, subject to applicable conditions.",
  announcement:
    "Delivery in Katihar only · ₹50 delivery charge · UPI QR & Cash on Delivery",
};

const numericKeys = new Set<keyof ShopSettings>(["deliveryChargePaise", "minOrderQty"]);

export async function getSettings(): Promise<ShopSettings> {
  try {
    const rows = await db.select().from(settingsTable);
    const merged: ShopSettings = { ...defaultSettings };
    for (const row of rows) {
      const key = row.key as keyof ShopSettings;
      if (!(key in defaultSettings)) continue;
      if (numericKeys.has(key)) {
        const parsed = Number(row.value);
        if (Number.isFinite(parsed)) {
          (merged[key] as number) = parsed;
        }
      } else {
        (merged[key] as string) = row.value;
      }
    }
    return merged;
  } catch (error) {
    console.error("[settings] falling back to defaults", error);
    return defaultSettings;
  }
}

export async function saveSettings(input: Partial<ShopSettings>) {
  const entries = Object.entries(input).filter(([key]) => key in defaultSettings);
  for (const [key, value] of entries) {
    await db
      .insert(settingsTable)
      .values({ key, value: String(value ?? "") })
      .onConflictDoUpdate({
        target: settingsTable.key,
        set: { value: String(value ?? "") },
      });
  }
}
