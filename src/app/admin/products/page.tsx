import Link from "next/link";
import type { Metadata } from "next";
import { deleteProductAction } from "@/app/admin/actions";
import { formatPrice } from "@/lib/format";
import { getCategories, getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Manage Products",
};

type Props = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts({ includeInactive: true, limit: 500 }),
    getCategories({ includeInactive: true }),
  ]);

  const categoryName = (slug: string) =>
    categories.find((category) => category.slug === slug)?.name ?? slug;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-maroon-deep">
            Products
          </h1>
          <p className="mt-1 text-sm text-ink-soft">
            {products.length} listings · add, edit or delete products. Changes appear on
            the storefront immediately.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-full bg-maroon px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-maroon-deep"
        >
          + Add product
        </Link>
      </div>

      {params.saved ? (
        <p className="mt-4 rounded-xl border border-leaf/40 bg-leaf/10 px-4 py-2.5 text-sm font-bold text-leaf">
          Product saved.
        </p>
      ) : null}
      {params.error ? (
        <p className="mt-4 rounded-xl border border-rose/40 bg-rose/10 px-4 py-2.5 text-sm font-bold text-rose">
          Please check the product details and try again.
        </p>
      ) : null}

      <div className="mt-5 overflow-x-auto rounded-2xl border border-maroon/10 bg-white">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-cream-deep text-[11px] uppercase tracking-wide text-ink-soft">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Size</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Photo</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-maroon/10">
            {products.map((product) => (
              <tr key={product.id} className="align-middle">
                <td className="px-4 py-3">
                  <p className="font-bold text-maroon-deep">{product.name}</p>
                  <p className="text-[11px] text-ink-soft">
                    {product.featured ? "Featured · " : ""}
                    {product.bestSeller ? "Bestseller · " : ""}
                    {product.newArrival ? "New · " : ""}
                    {product.festive ? "Festive" : ""}
                    {!product.featured && !product.bestSeller && !product.newArrival && !product.festive
                      ? "Standard"
                      : ""}
                  </p>
                </td>
                <td className="px-4 py-3 text-xs text-ink-soft">
                  {categoryName(product.categorySlug)}
                </td>
                <td className="px-4 py-3 text-xs text-ink-soft">
                  {product.sizeLabel || "—"}
                </td>
                <td className="px-4 py-3 font-bold text-maroon">
                  {formatPrice(product.pricePaise)}
                </td>
                <td className="px-4 py-3">
                  {product.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="size-10 rounded-lg border border-maroon/10 object-cover"
                    />
                  ) : (
                    <span className="rounded-full bg-cream-deep px-2 py-1 text-[10px] font-bold uppercase text-ink-soft">
                      placeholder
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${
                      product.active ? "bg-leaf/15 text-leaf" : "bg-ink-soft/15 text-ink-soft"
                    }`}
                  >
                    {product.active ? "live" : "hidden"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/products/${product.id}`}
                      className="rounded-full border border-maroon/25 px-3 py-1.5 text-xs font-bold text-maroon-deep transition hover:bg-cream-deep"
                    >
                      Edit
                    </Link>
                    <form action={deleteProductAction}>
                      <input type="hidden" name="id" value={product.id} />
                      <button
                        type="submit"
                        className="rounded-full border border-rose/40 px-3 py-1.5 text-xs font-bold text-rose transition hover:bg-rose/10"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
