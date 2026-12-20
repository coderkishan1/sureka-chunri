import Link from "next/link";
import type { Metadata } from "next";
import { ProductForm } from "@/components/admin/product-form";
import { getCategories } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Add Product" };

export default async function NewProductPage() {
  const categories = await getCategories({ includeInactive: true });

  return (
    <div>
      <nav className="text-xs font-medium text-ink-soft">
        <Link href="/admin/products" className="hover:text-maroon">
          Products
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-maroon-deep">Add product</span>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-semibold text-maroon-deep">
        Add a new product
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        Fill in the details from the shop’s inventory sheet. Leave the price blank if it
        is not fixed yet.
      </p>
      <div className="mt-6">
        <ProductForm categories={categories.map(({ slug, name }) => ({ slug, name }))} />
      </div>
    </div>
  );
}
