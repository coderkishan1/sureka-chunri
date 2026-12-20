import Link from "next/link";
import type { Product } from "@/db/schema";
import { formatPrice } from "@/lib/format";
import { ProductImage } from "@/components/product-image";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { buildProductMessage } from "@/lib/whatsapp";

type Props = {
  product: Product;
  categoryName?: string;
  whatsapp: string;
  shopName: string;
};

export function ProductCard({ product, categoryName, whatsapp, shopName }: Props) {
  const message = buildProductMessage(product, shopName);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-maroon/10 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/product/${product.slug}`} className="relative block h-44 overflow-hidden">
        <ProductImage
          src={product.imageUrl}
          alt={product.name}
          className="transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1">
          {product.badge ? (
            <span className="rounded-full bg-maroon-deep/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-gold">
              {product.badge}
            </span>
          ) : null}
          {product.placeholder ? (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
              Placeholder
            </span>
          ) : null}
        </div>
        {product.sizeLabel ? (
          <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-soft">
            {product.sizeLabel}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-saffron">
          {categoryName ?? product.categorySlug}
        </p>
        <h3 className="font-display text-base font-bold leading-snug text-maroon-deep">
          <Link href={`/product/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="font-display text-lg font-bold text-maroon">
          {formatPrice(product.pricePaise)}
        </p>
        <p className="text-[11px] text-ink-soft">
          {product.pricePaise === null ? "Fixed retail price to be added" : "Fixed retail price"}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-3">
          <AddToCartButton
            product={{
              slug: product.slug,
              name: product.name,
              categorySlug: product.categorySlug,
              sizeLabel: product.sizeLabel,
              pricePaise: product.pricePaise,
            }}
            variant="outline"
            label="Add to Cart"
            className="flex-1"
          />
          <WhatsAppButton
            phone={whatsapp}
            message={message}
            ariaLabel={`Buy ${product.name} on WhatsApp`}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-leaf text-white transition hover:bg-leaf/90"
          >
            <span aria-hidden>💬</span>
          </WhatsAppButton>
        </div>
      </div>
    </article>
  );
}
