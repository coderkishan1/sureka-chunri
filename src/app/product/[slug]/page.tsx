import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { formatPrice } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { getCategories, getProductBySlug, getRelatedProducts } from "@/lib/queries";
import { buildProductMessage } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: `${product.name} (${product.sizeLabel}) at Sureka Chunri, Katihar. ${product.description}`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([getProductBySlug(slug), getSettings()]);
  if (!product) notFound();

  const [categories, related] = await Promise.all([
    getCategories(),
    getRelatedProducts(product, 4),
  ]);
  const category = categories.find((item) => item.slug === product.categorySlug);
  const message = buildProductMessage(product, settings.shopName);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="text-xs font-medium text-ink-soft">
        <Link href="/" className="hover:text-maroon">
          Home
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <Link href="/catalogue" className="hover:text-maroon">
          Shop
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <Link href={`/catalogue?category=${product.categorySlug}`} className="hover:text-maroon">
          {category?.name ?? product.categorySlug}
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-maroon-deep">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="overflow-hidden rounded-[2rem] border border-maroon/15 bg-white shadow-soft">
          <div className="h-[340px] sm:h-[460px]">
            <ProductImage src={product.imageUrl} alt={product.name} />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/catalogue?category=${product.categorySlug}`}
              className="rounded-full bg-cream-deep px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-maroon-deep"
            >
              {category?.emoji} {category?.name ?? product.categorySlug}
            </Link>
            {product.badge ? (
              <span className="rounded-full bg-maroon px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                {product.badge}
              </span>
            ) : null}
            {product.placeholder ? (
              <span className="rounded-full border border-gold/60 bg-gold-soft/30 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Placeholder listing
              </span>
            ) : null}
          </div>

          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-maroon-deep">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-end gap-3">
            <p className="font-display text-3xl font-bold text-maroon">
              {formatPrice(product.pricePaise)}
            </p>
            {product.sizeLabel ? (
              <p className="rounded-full bg-cream-deep px-3 py-1 text-xs font-bold text-ink-soft">
                Size / pack: {product.sizeLabel}
              </p>
            ) : null}
          </div>
          <p className="mt-1 text-xs text-ink-soft">
            {product.pricePaise === null
              ? "Fixed retail price will be added by the shop. Ask on WhatsApp for today’s price."
              : "Fixed retail price at Sureka Chunri, Katihar."}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-ink-soft">{product.description}</p>

          <div className="mt-6 rounded-2xl border border-maroon/15 bg-white p-5">
            <div className="flex flex-col gap-2 sm:flex-row">
              <AddToCartButton
                product={{
                  slug: product.slug,
                  name: product.name,
                  categorySlug: product.categorySlug,
                  sizeLabel: product.sizeLabel,
                  pricePaise: product.pricePaise,
                }}
                variant="solid"
                label="Add to Cart"
                className="flex-1 py-3"
              />
              <WhatsAppButton
                phone={settings.whatsapp}
                message={message}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-leaf px-5 py-3 text-sm font-bold text-white transition hover:bg-leaf/90"
              >
                💬 Buy on WhatsApp
              </WhatsAppButton>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-soft">
              <Link href="/cart" className="font-bold text-maroon underline underline-offset-4">
                Go to cart &amp; checkout →
              </Link>
              <span>
                Delivery {settings.deliveryArea} · ₹
                {Math.round(settings.deliveryChargePaise / 100)}
              </span>
            </div>
          </div>

          <ul className="mt-5 grid gap-2 rounded-2xl border border-maroon/10 bg-cream p-5 text-sm text-ink-soft sm:grid-cols-2">
            <li>🚚 Delivery: {settings.deliveryArea}</li>
            <li>💸 Delivery charge: ₹{Math.round(settings.deliveryChargePaise / 100)}</li>
            <li>💳 Payment: UPI QR &amp; Cash on Delivery</li>
            <li>↩️ {settings.returnsPolicy}</li>
            <li>🕘 Shop hours: {settings.hours}</li>
            <li>📍 {settings.address}</li>
          </ul>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-maroon-deep sm:text-3xl">
              You may also like
            </h2>
            <Link
              href={`/catalogue?category=${product.categorySlug}`}
              className="text-sm font-bold text-maroon underline underline-offset-4"
            >
              More in {category?.name ?? "catalogue"}
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard
                key={item.slug}
                product={item}
                categoryName={
                  categories.find((entry) => entry.slug === item.categorySlug)?.name ??
                  item.categorySlug
                }
                whatsapp={settings.whatsapp}
                shopName={settings.shopName}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
