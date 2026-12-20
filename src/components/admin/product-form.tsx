"use client";

import Link from "next/link";
import { useState } from "react";
import { saveProductAction } from "@/app/admin/actions";
import type { Product } from "@/db/schema";

type CategoryOption = { slug: string; name: string };

type Props = {
  categories: CategoryOption[];
  product?: Product;
};

const toggles = [
  { key: "featured", label: "Featured on homepage" },
  { key: "bestSeller", label: "Best seller" },
  { key: "newArrival", label: "New arrival" },
  { key: "festive", label: "Festive collection" },
  { key: "active", label: "Visible in shop" },
  { key: "placeholder", label: "Placeholder listing (no real photo/price yet)" },
] as const;

export function ProductForm({ categories, product }: Props) {
  const [preview, setPreview] = useState<string | null>(product?.imageUrl ?? null);

  return (
    <form action={saveProductAction} className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      {product ? <input type="hidden" name="id" value={product.id} /> : null}

      <div className="space-y-4">
        <div className="rounded-2xl border border-maroon/10 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-maroon-deep">
            Product details
          </h2>
          <div className="mt-4 grid gap-4">
            <Field label="Product name">
              <input
                name="name"
                required
                defaultValue={product?.name ?? ""}
                placeholder="e.g. Chunri — Red with Gold Zari Border"
                className={inputClass}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category">
                <select
                  name="categorySlug"
                  defaultValue={product?.categorySlug ?? categories[0]?.slug ?? ""}
                  className={inputClass}
                >
                  {categories.map((category) => (
                    <option key={category.slug} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Size / pack size">
                <input
                  name="sizeLabel"
                  defaultValue={product?.sizeLabel ?? ""}
                  placeholder="e.g. Free size, 108 beads, 50 g"
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Fixed retail price (₹)">
                <input
                  name="price"
                  inputMode="decimal"
                  defaultValue={
                    product?.pricePaise ? String(product.pricePaise / 100) : ""
                  }
                  placeholder="Leave blank for “Price on request”"
                  className={inputClass}
                />
              </Field>
              <Field label="Badge (optional)">
                <input
                  name="badge"
                  defaultValue={product?.badge ?? ""}
                  placeholder="e.g. Bestseller, New"
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Description">
              <textarea
                name="description"
                rows={4}
                defaultValue={product?.description ?? ""}
                placeholder="Material, size, usage, care instructions…"
                className={inputClass}
              />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border border-maroon/10 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-maroon-deep">
            Visibility
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {toggles.map((toggle) => (
              <label
                key={toggle.key}
                className="flex items-start gap-2 rounded-xl border border-maroon/10 bg-cream px-3 py-2 text-xs font-semibold text-ink-soft"
              >
                <input
                  type="checkbox"
                  name={toggle.key}
                  defaultChecked={
                    product
                      ? Boolean(product[toggle.key])
                      : toggle.key === "active"
                  }
                  className="mt-0.5 size-4 accent-maroon"
                />
                {toggle.label}
              </label>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Stock (optional)">
              <input
                name="stock"
                type="number"
                min={0}
                defaultValue={product?.stock ?? 0}
                className={inputClass}
              />
            </Field>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-maroon/10 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-maroon-deep">
            Product photo
          </h2>
          <p className="mt-1 text-xs text-ink-soft">
            Upload a JPG or PNG (max 1.5 MB) or paste an image URL. Leave empty to keep
            the “Photo coming soon” placeholder.
          </p>

          <div className="mt-3 overflow-hidden rounded-xl border border-maroon/10 bg-cream">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Product preview" className="h-44 w-full object-cover" />
            ) : (
              <div className="flex h-44 flex-col items-center justify-center gap-1 text-center">
                <span className="text-3xl" aria-hidden>
                  🪔
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  Photo coming soon
                </span>
              </div>
            )}
          </div>

          <label className="mt-3 block">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
              Upload image
            </span>
            <input
              type="file"
              name="imageFile"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) setPreview(URL.createObjectURL(file));
              }}
              className="w-full rounded-xl border border-maroon/20 bg-cream px-3 py-2 text-xs file:mr-3 file:rounded-full file:border-0 file:bg-maroon file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-cream"
            />
          </label>

          <label className="mt-3 block">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
              …or image URL
            </span>
            <input
              name="imageUrl"
              defaultValue={product?.imageUrl?.startsWith("data:") ? "" : (product?.imageUrl ?? "")}
              placeholder="https://…"
              className={inputClass}
            />
          </label>
        </div>

        <div className="rounded-2xl border border-gold/50 bg-gold-soft/25 p-4 text-xs leading-relaxed text-ink-soft">
          <p className="font-bold text-maroon-deep">Pricing reminder</p>
          <p className="mt-1">
            Only enter the shop’s fixed retail price. If the price is not decided yet,
            leave it blank — the storefront will show “Price on request” and the total
            will be confirmed on WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-full bg-maroon px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-maroon-deep"
          >
            {product ? "Save changes" : "Add product"}
          </button>
          <Link
            href="/admin/products"
            className="rounded-full border border-maroon/25 px-5 py-2.5 text-sm font-bold text-maroon-deep transition hover:bg-cream-deep"
          >
            Cancel
          </Link>
        </div>
      </div>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-maroon/20 bg-cream px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink-soft/50 focus:border-maroon";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
        {label}
      </span>
      {children}
    </label>
  );
}
