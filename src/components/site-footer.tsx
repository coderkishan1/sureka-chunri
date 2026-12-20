import Link from "next/link";
import type { ShopSettings } from "@/lib/settings";

type FooterCategory = { slug: string; name: string };

export function SiteFooter({
  settings,
  categories,
}: {
  settings: ShopSettings;
  categories: FooterCategory[];
}) {
  return (
    <footer className="mt-20 bg-maroon-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-saffron to-maroon font-display text-lg font-bold text-cream">
              SC
            </span>
            <div>
              <p className="font-display text-xl font-bold">{settings.shopName}</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                Puja &amp; Devotional Essentials
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
            {settings.tagline} Serving homes and temples across Katihar with chunri,
            deity poshak, idols, malas and complete puja samagri.
          </p>
          <div className="mt-4 space-y-1 text-sm text-cream/80">
            <p>📍 {settings.address}</p>
            <p>
              📞{" "}
              <a className="underline decoration-gold/60 underline-offset-4" href={`tel:${settings.phone.replace(/\s/g, "")}`}>
                {settings.phone}
              </a>
            </p>
            <p>🕘 {settings.hours}</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Shop</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/75">
            <li>
              <Link href="/catalogue" className="transition hover:text-gold">
                All products
              </Link>
            </li>
            <li>
              <Link href="/catalogue?collection=featured" className="transition hover:text-gold">
                Featured
              </Link>
            </li>
            <li>
              <Link href="/catalogue?collection=best" className="transition hover:text-gold">
                Best sellers
              </Link>
            </li>
            <li>
              <Link href="/catalogue?collection=new" className="transition hover:text-gold">
                New arrivals
              </Link>
            </li>
            <li>
              <Link href="/catalogue?collection=festive" className="transition hover:text-gold">
                Festive collection
              </Link>
            </li>
            <li>
              <Link href="/cart" className="transition hover:text-gold">
                Cart &amp; checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Categories
          </p>
          <ul className="mt-4 space-y-2 text-sm text-cream/75">
            {categories.slice(0, 8).map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/catalogue?category=${category.slug}`}
                  className="transition hover:text-gold"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/catalogue" className="font-semibold text-gold">
                View all categories →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Store &amp; policies
          </p>
          <ul className="mt-4 space-y-2 text-sm text-cream/75">
            <li>
              <Link href="/about" className="transition hover:text-gold">
                About {settings.shopName}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-gold">
                Store location &amp; hours
              </Link>
            </li>
            <li>
              <Link href="/about#delivery" className="transition hover:text-gold">
                Delivery ({settings.deliveryArea})
              </Link>
            </li>
            <li>
              <Link href="/about#returns" className="transition hover:text-gold">
                Return / exchange policy
              </Link>
            </li>
            <li>
              <Link href="/admin" className="transition hover:text-gold">
                Shop admin
              </Link>
            </li>
          </ul>
          <div className="mt-4 rounded-xl border border-cream/15 bg-cream/5 p-3 text-xs text-cream/70">
            <p className="font-semibold text-gold">Payment</p>
            <p className="mt-1">UPI QR &amp; Cash on Delivery</p>
            <p>Delivery charge: ₹{Math.round(settings.deliveryChargePaise / 100)}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pb-24 pt-5 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {settings.shopName}, Katihar. All rights reserved.
          </p>
          <p>
            Demo catalogue: product photos and prices are placeholders until the shop
            uploads real inventory.
          </p>
        </div>
      </div>
    </footer>
  );
}
