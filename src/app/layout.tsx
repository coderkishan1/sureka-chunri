import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CartDock } from "@/components/cart-dock";
import { getSettings } from "@/lib/settings";
import { getCategories } from "@/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL("https://surekachunri.example"),
    title: {
      default: `${settings.shopName} — Puja & Devotional Essentials, Katihar`,
      template: `%s · ${settings.shopName}`,
    },
    description: `${settings.tagline} Shop chunri, Laddu Gopal poshak, Ganesh & Lakshmi idols, malas, aasan, sindoor, roli, moli, kapoor, dhoop, agarbatti and puja samagri at ${settings.shopName}, ${settings.address}. Delivery in Katihar.`,
    keywords: [
      "Sureka Chunri",
      "puja samagri Katihar",
      "chunri shop Katihar",
      "Laddu Gopal poshak",
      "religious products Bihar",
      "puja essentials online",
    ],
    openGraph: {
      title: `${settings.shopName} — Puja & Devotional Essentials`,
      description: settings.tagline,
      type: "website",
      locale: "en_IN",
      images: ["/images/hero.jpg"],
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-cream text-ink antialiased">
        <CartProvider deliveryChargePaise={settings.deliveryChargePaise}>
          <SiteHeader settings={settings} />
          <main>{children}</main>
          <SiteFooter
            settings={settings}
            categories={categories.map((category) => ({
              slug: category.slug,
              name: category.name,
            }))}
          />
          <CartDock settings={settings} />
        </CartProvider>
      </body>
    </html>
  );
}
