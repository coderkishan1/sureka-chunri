import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getSettings } from "@/lib/settings";
import { getCategories, getCategoryCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About the Shop",
  description:
    "About Sureka Chunri — a traditional Indian religious and devotional products shop in Katihar, Bihar, selling puja samagri, chunri, deity poshak and festival essentials.",
};

export default async function AboutPage() {
  const settings = await getSettings();
  const [categories, counts] = await Promise.all([getCategories(), getCategoryCounts()]);

  return (
    <div>
      <section className="mandala border-b border-maroon/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
            About us
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-maroon-deep sm:text-5xl">
            {settings.shopName}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            {settings.tagline} A traditional Indian religious and devotional products
            shop in Katihar, Bihar — serving homes, temples and bulk buyers with puja
            samagri, deity clothing, devotional accessories and festival essentials.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/catalogue"
              className="rounded-full bg-maroon px-5 py-3 text-sm font-bold text-cream transition hover:bg-maroon-deep"
            >
              Shop the catalogue
            </Link>
            <WhatsAppButton
              phone={settings.whatsapp}
              message={`Hello ${settings.shopName}, I would like to know more about your products.`}
            >
              💬 WhatsApp the shop
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[2rem] border border-maroon/15 shadow-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about.jpg"
            alt="Inside the Sureka Chunri store"
            className="h-[320px] w-full object-cover sm:h-[420px]"
            loading="lazy"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="Our story"
            title="A neighbourhood store for every pooja"
            description="Sureka Chunri has grown around the needs of Katihar families — from daily aarti essentials to complete festive sets for Diwali, Navratri and weddings."
          />
          <div className="mt-6 space-y-3 text-sm leading-relaxed text-ink-soft">
            <p>
              The shop keeps a wide range of chunri with zari borders, poshak sets for
              Laddu Gopal, Ganesh and Lakshmi, brass and clay idols, rudraksha and tulsi
              malas, aasan, jhanda and the everyday pooja items — sindoor, roli, moli,
              kapoor, dhoop and agarbatti.
            </p>
            <p>
              Customers can browse the catalogue online, add items to a cart and send the
              complete order to the shop on WhatsApp. Prices are fixed at the counter, and
              delivery is available across Katihar.
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-maroon/10 bg-white p-4 text-sm">
              <p className="text-[11px] font-bold uppercase tracking-wide text-saffron">
                Store address
              </p>
              <p className="mt-1 text-ink">{settings.address}</p>
            </div>
            <div className="rounded-2xl border border-maroon/10 bg-white p-4 text-sm">
              <p className="text-[11px] font-bold uppercase tracking-wide text-saffron">
                Opening hours
              </p>
              <p className="mt-1 text-ink">{settings.hours}</p>
              <p className="text-ink-soft">Phone: {settings.phone}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-maroon/10 bg-white/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <SectionHeading
            eyebrow="What we stock"
            title="Fifteen categories, one trusted counter"
            description="Counts below come live from the shop catalogue."
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/catalogue?category=${category.slug}`}
                className="rounded-2xl border border-maroon/10 bg-cream p-4 transition hover:border-gold hover:shadow-soft"
              >
                <p className="text-2xl" aria-hidden>
                  {category.emoji}
                </p>
                <p className="mt-2 font-display text-sm font-bold text-maroon-deep">
                  {category.name}
                </p>
                <p className="text-[11px] text-ink-soft">{category.tagline}</p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-saffron">
                  {counts[category.slug] ?? 0} items
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div
            id="delivery"
            className="scroll-mt-28 rounded-3xl border border-maroon/10 bg-white p-6 shadow-soft"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-saffron">
              Delivery
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-maroon-deep">
              Katihar delivery
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>🚚 Delivery area: {settings.deliveryArea}.</li>
              <li>
                💸 Delivery charge: ₹{Math.round(settings.deliveryChargePaise / 100)} per
                order.
              </li>
              <li>🧾 Minimum order: {settings.minOrderQty} item.</li>
              <li>🕘 Orders confirmed before closing time are delivered the same day where possible.</li>
              <li>💳 Payment: UPI QR or Cash on Delivery.</li>
            </ul>
          </div>

          <div
            id="returns"
            className="scroll-mt-28 rounded-3xl border border-maroon/10 bg-white p-6 shadow-soft"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-saffron">
              Returns &amp; exchange
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-maroon-deep">
              Our policy
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {settings.returnsPolicy}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              <li>• Please check the item while receiving the delivery.</li>
              <li>• Used or opened puja items cannot be returned.</li>
              <li>• Exchange requests are subject to stock availability.</li>
              <li>• Contact the shop on WhatsApp for any issue with an order.</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-gold/50 bg-gold-soft/25 p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-saffron">
            Demo catalogue notice
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-maroon-deep">
            Photos and prices are placeholders
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            This storefront is ready for real inventory. Until the shop uploads actual
            product photos, pack sizes and fixed retail prices, product images show a
            “Photo coming soon” placeholder and prices show “Price on request”. No
            payment is taken online — orders are confirmed by the shop on WhatsApp.
          </p>
        </div>
      </section>
    </div>
  );
}
