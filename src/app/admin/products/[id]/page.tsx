import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductForm } from "@/components/admin/product-form";
import { getCategories, getProductById } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Edit Product" };

type Props = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const productId = Number(id);
  if (!Number.isFinite(productId)) notFound();

  const [product, categories] = await Promise.all([
    getProductById(productId),
    getCategories({ includeInactive: true }),
  ]);
  if (!product) notFound();

  return (
    <div>
      <nav className="text-xs font-medium text-ink-soft">
        <Link href="/admin/products" className="hover:text-maroon">
          Products
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-maroon-deep">{product.name}</span>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-semibold text-maroon-deep">
        Edit product
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        Update the photo, price, pack size or visibility.{" "}
        <Link href={`/product/${product.slug}`} className="font-bold text-maroon underline underline-offset-4">
          View on storefront →
        </Link>
      </p>
      <div className="mt-6">
        <ProductForm
          categories={categories.map(({ slug, name }) => ({ slug, name }))}
          product={product}
        />
      </div>
    </div>
  );
}
