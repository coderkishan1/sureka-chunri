import Link from "next/link";
import { CategoryTile } from "@/components/category-tile";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getSettings } from "@/lib/settings";
import { getCategories, getCategoryCounts, getProducts } from "@/lib/queries";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

const whyUs = [
  {
    icon: "🛕",
    title: "Trusted Katihar store",
    body: "A neighbourhood shop families have relied on for years — now with an easy online catalogue.",
  },
  {
    icon: "🧵",
    title: "Handpicked chunri & poshak",
    body: "Zari borders, gota patti and festival-ready poshak sets for every deity in your home mandir.",
  },
  {
    icon: "🚚",
    title: "Katihar delivery",
    body: "Delivery across Katihar with a flat ₹50 charge. Order on WhatsApp and we will confirm the slot.",
  },
  {
    icon: "💳",
    title: "UPI QR & Cash on Delivery",
    body: "Pay by scanning the shop UPI QR or choose cash on delivery. No online payment gateway needed.",
  },
];

export default async function HomePage() {
  const settings = await getSettings();
  const [categories, counts, featured, bestSellers, newArrivals, festive, allProducts] =
    await Promise.all([
      getCategories(),
      getCategoryCounts(),
      getProducts({ collection: "featured", limit: 8 }),
      getProducts({ collection: "best", limit: 4 }),
      getProducts({ collection: "new", limit: 4 }),
      getProducts({ collection: "festive", limit: 4 }),
      getProducts({ limit: 200 }),
    ]);

  const categoryName = (slug: string) =>
    categories.find((category) => category.slug === slug)?.name ?? slug;

  const pricedCount = allProducts.filter((product) => product.pricePaise !== null).length;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-maroon/10 bg-maroon-deep">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-puja.jpg.png"
            alt="Puja essentials, chunri and brass items at Sureka Chunri"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-maroon-deep via-maroon-deep/85 to-maroon-deep/35" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/60 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
              🪔 Katihar, Bihar · Since the neighbourhood mandir
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] text-cream sm:text-5xl lg:text-6xl">
              Your Trusted Destination for{" "}
              <span className="text-gold">Puja &amp; Devotional Essentials</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
              Chunri, Laddu Gopal poshak, Ganesh &amp; Lakshmi idols, malas, aasan,
              sindoor, roli, moli, kapoor, dhoop and agarbatti — everything for your
              daily pooja and festive celebrations, delivered across Katihar.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/catalogue"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-maroon-deep shadow-lift transition hover:bg-gold-soft"
              >
                Shop Now <span aria-hidden>→</span>
              </Link>
              <WhatsAppButton
                phone={settings.whatsapp}
                message={`Hello ${settings.shopName}, I would like to know more about your puja and devotional products.`}
                className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-6 py-3.5 text-sm font-bold text-cream backdrop-blur transition hover:bg-cream/20"
              >
                💬 Order on WhatsApp
              </WhatsAppButton>
            </div>

            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-cream/15 pt-6 text-cream">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-cream/60">
                  Categories
                </dt>
                <dd className="font-display text-2xl font-bold text-gold">{categories.length}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-cream/60">
                  Products
                </dt>
                <dd className="font-display text-2xl font-bold text-gold">{allProducts.length}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-cream/60">
                  Delivery
                </dt>
                <dd className="font-display text-2xl font-bold text-gold">
                  ₹{Math.round(settings.deliveryChargePaise / 100)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative hidden lg:block">
            <div className="overflow-hidden rounded-[2rem] border border-gold/30 shadow-lift">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/festive.jpg"
                alt="Festive puja collection with diyas, marigold and chunri"
                className="h-[420px] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-64 rounded-2xl border border-gold/40 bg-cream/95 p-4 shadow-lift backdrop-blur">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-saffron">
                Festive collection
              </p>
              <p className="mt-1 font-display text-lg font-bold text-maroon-deep">
                Diwali &amp; pooja season
              </p>
              <Link
                href="/catalogue?collection=festive"
                className="mt-2 inline-block text-xs font-bold text-maroon underline underline-offset-4"
              >
                Explore festive picks →
              </Link>
            </div>
          </div>
        </div>

        <div className="relative border-t border-cream/10 bg-maroon-deep/80 py-2.5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/70 sm:px-6">
            <span>📍 {settings.address}</span>
            <span>🕘 {settings.hours}</span>
            <span>🚚 {settings.deliveryArea}</span>
            <span>💳 UPI QR &amp; COD</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Shop by category"
          title="Find everything for your pooja"
          description="Fifteen curated categories covering deity clothing, idols, sacred threads and daily puja samagri."
          action={
            <Link
              href="/catalogue"
              className="inline-flex items-center gap-2 rounded-full border border-maroon/25 px-5 py-2.5 text-sm font-bold text-maroon-deep transition hover:border-maroon hover:bg-cream-deep"
            >
              View all products →
            </Link>
          }
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <CategoryTile
              key={category.slug}
              category={category}
              count={counts[category.slug] ?? 0}
            />
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="border-y border-maroon/10 bg-white/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Featured"
            title="Featured products"
            description="Handpicked items from the Sureka Chunri counter — photos and fixed prices will be updated by the shop."
            action={
              <Link
                href="/catalogue?collection=featured"
                className="text-sm font-bold text-maroon underline underline-offset-4"
              >
                See all featured
              </Link>
            }
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.slice(0, 4).map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                categoryName={categoryName(product.categorySlug)}
                whatsapp={settings.whatsapp}
                shopName={settings.shopName}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers + new arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Most loved" title="Best sellers" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {bestSellers.slice(0, 2).map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  categoryName={categoryName(product.categorySlug)}
                  whatsapp={settings.whatsapp}
                  shopName={settings.shopName}
                />
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Just added" title="New arrivals" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {newArrivals.slice(0, 2).map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  categoryName={categoryName(product.categorySlug)}
                  whatsapp={settings.whatsapp}
                  shopName={settings.shopName}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Festive collection */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] border border-gold/40 bg-maroon-deep text-cream shadow-lift">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <div className="mandala p-8 sm:p-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold">
                Festive collection
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                Everything for Diwali, Navratri &amp; pooja season
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-cream/75">
                Chunri with zari borders, new poshak sets, brass idols, diyas, marigold
                garlands and complete puja samagri — packed fresh for every festival.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/catalogue?collection=festive"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-maroon-deep transition hover:bg-gold-soft"
                >
                  Shop festive →
                </Link>
                <Link
                  href="/catalogue?category=chunri"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3 text-sm font-bold text-cream transition hover:bg-cream/10"
                >
                  Browse chunri
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 p-3">
              {festive.slice(0, 4).map((product) => (
                <Link
                  key={product.slug}
                  href={`/product/${product.slug}`}
                  className="group relative overflow-hidden rounded-xl"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.imageUrl ?? "/images/product-placeholder.svg"}
                    alt={product.name}
                    loading="lazy"
                    className="h-32 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-40"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-deep/90 to-transparent p-2">
                    <p className="truncate text-[11px] font-bold text-cream">{product.name}</p>
                    <p className="text-[10px] text-gold">{formatPrice(product.pricePaise)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[2rem] border border-maroon/15 shadow-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about.jpg"
            alt="Inside the Sureka Chunri store in Katihar"
            className="h-[320px] w-full object-cover sm:h-[420px]"
            loading="lazy"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="About us"
            title={`About ${settings.shopName}`}
            description={`${settings.shopName} is a traditional Indian religious and devotional products shop in Katihar, Bihar. We stock puja samagri, deity clothing, devotional accessories, decorative items and festival essentials for homes and temples.`}
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Chunri, poshak & deity idols",
              "Malas, aasan & jhanda",
              "Sindoor, roli, moli & kapoor",
              "Agarbatti, dhoop & samagri kits",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                <span className="mt-0.5 text-leaf" aria-hidden>
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-maroon/10 bg-white p-4 text-sm text-ink-soft">
            <p className="font-semibold text-maroon-deep">Store details</p>
            <p className="mt-1">📍 {settings.address}</p>
            <p>🕘 {settings.hours}</p>
            <p>
              📞{" "}
              <a className="font-semibold text-maroon" href={`tel:${settings.phone.replace(/\s/g, "")}`}>
                {settings.phone}
              </a>
            </p>
            <p>↩️ {settings.returnsPolicy}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="rounded-full bg-maroon px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-maroon-deep"
            >
              More about the shop
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-maroon/25 px-5 py-2.5 text-sm font-bold text-maroon-deep transition hover:bg-cream-deep"
            >
              Visit / contact us
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-maroon/10 bg-white/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Why choose us"
            title="Shopping that feels like the neighbourhood store"
            align="center"
            description="Simple ordering, honest fixed prices and personal service from a shop that knows its customers."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-maroon/10 bg-cream p-5 shadow-soft"
              >
                <p className="text-3xl" aria-hidden>
                  {item.icon}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-maroon-deep">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-6 rounded-[2rem] border border-leaf/25 bg-leaf/10 p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-leaf">
              Order on WhatsApp
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-maroon-deep sm:text-4xl">
              Not sure what to buy? Just message us.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
              Send us your pooja list, festival requirement or bulk order and we will
              share availability, fixed prices and delivery details for Katihar. You can
              also build a cart on this site and send the full order in one message.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <WhatsAppButton
                phone={settings.whatsapp}
                message={`Hello ${settings.shopName}, I need help choosing puja and devotional products.`}
              >
                💬 Chat on WhatsApp
              </WhatsAppButton>
              <Link
                href="/catalogue"
                className="inline-flex items-center gap-2 rounded-full border border-maroon/25 bg-white px-5 py-3 text-sm font-bold text-maroon-deep transition hover:bg-cream-deep"
              >
                Browse the catalogue
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-leaf/25 bg-white p-5 text-sm text-ink-soft">
            <p className="font-display text-lg font-bold text-maroon-deep">
              {settings.phone}
            </p>
            <p className="mt-1">WhatsApp orders · {settings.hours}</p>
            <p className="mt-3">🚚 Delivery: {settings.deliveryArea}</p>
            <p>💸 Delivery charge: ₹{Math.round(settings.deliveryChargePaise / 100)}</p>
            <p>🧾 Minimum order: {settings.minOrderQty} item</p>
            <p>💳 Payment: UPI QR &amp; Cash on Delivery</p>
          </div>
        </div>
      </section>

      {/* Location & hours */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-[2rem] border border-maroon/15 bg-white shadow-soft">
            <iframe
              title={`${settings.shopName} location on Google Maps`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(settings.mapQuery)}&output=embed`}
              className="h-[320px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-[2rem] border border-maroon/10 bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
              Store location &amp; hours
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-maroon-deep">
              Visit us in Katihar
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                  Address
                </dt>
                <dd className="text-ink">{settings.address}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                  Opening hours
                </dt>
                <dd className="text-ink">{settings.hours}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                  Phone / WhatsApp
                </dt>
                <dd className="text-ink">{settings.phone}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                  Delivery
                </dt>
                <dd className="text-ink">
                  {settings.deliveryArea} · ₹{Math.round(settings.deliveryChargePaise / 100)}
                </dd>
              </div>
            </dl>
            <p className="mt-4 rounded-xl bg-cream-deep px-3 py-2 text-xs text-ink-soft">
              Map location can be updated by the shop owner in Admin → Settings.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-maroon px-4 py-2 text-xs font-bold text-cream transition hover:bg-maroon-deep"
              >
                Open in Google Maps
              </a>
              <Link
                href="/contact"
                className="rounded-full border border-maroon/25 px-4 py-2 text-xs font-bold text-maroon-deep transition hover:bg-cream-deep"
              >
                Contact details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue note */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-gold/50 bg-gold-soft/25 px-5 py-4 text-xs leading-relaxed text-ink-soft">
          <strong className="text-maroon-deep">Demo catalogue notice:</strong> product
          photos are placeholders and {pricedCount === 0 ? "no fixed prices have been" : "some fixed prices have been"}{" "}
          added yet. The shop owner can add real photos, pack sizes and fixed retail
          prices from Admin → Products. Until then, prices show as “Price on request”
          and no amount is charged online.
        </div>
      </section>
    </div>
  );
}
