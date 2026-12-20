import Link from "next/link";
import type { Metadata } from "next";
import { deleteCategoryAction, saveCategoryAction } from "@/app/admin/actions";
import { getCategories, getCategoryCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Manage Categories" };

type Props = { searchParams: Promise<{ saved?: string; error?: string }> };

const inputClass =
  "w-full rounded-xl border border-maroon/20 bg-cream px-3 py-2 text-sm outline-none focus:border-maroon";

export default async function AdminCategoriesPage({ searchParams }: Props) {
  const params = await searchParams;
  const [categories, counts] = await Promise.all([
    getCategories({ includeInactive: true }),
    getCategoryCounts(),
  ]);

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-maroon-deep">Categories</h1>
      <p className="mt-1 text-sm text-ink-soft">
        {categories.length} categories power the shop navigation and filters.
      </p>

      {params.saved ? (
        <p className="mt-4 rounded-xl border border-leaf/40 bg-leaf/10 px-4 py-2.5 text-sm font-bold text-leaf">
          Category saved.
        </p>
      ) : null}
      {params.error ? (
        <p className="mt-4 rounded-xl border border-rose/40 bg-rose/10 px-4 py-2.5 text-sm font-bold text-rose">
          Please check the category details and try again.
        </p>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-maroon/10 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-maroon-deep">
            Add a category
          </h2>
          <form action={saveCategoryAction} className="mt-4 grid gap-3">
            <label className="block">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Name
              </span>
              <input name="name" required placeholder="e.g. Chunri" className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Tagline
              </span>
              <input
                name="tagline"
                placeholder="Short description shown under the name"
                className={inputClass}
              />
            </label>
            <div className="grid grid-cols-[80px_1fr] gap-3">
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  Emoji
                </span>
                <input name="emoji" defaultValue="🪔" className={inputClass} />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  Category image (optional)
                </span>
                <input
                  type="file"
                  name="imageFile"
                  accept="image/*"
                  className="w-full rounded-xl border border-maroon/20 bg-cream px-2 py-1.5 text-xs file:mr-2 file:rounded-full file:border-0 file:bg-maroon file:px-3 file:py-1 file:text-xs file:font-bold file:text-cream"
                />
              </label>
            </div>
            <label className="flex items-center gap-2 text-xs font-bold text-ink-soft">
              <input type="checkbox" name="active" defaultChecked className="size-4 accent-maroon" />
              Visible in shop
            </label>
            <button
              type="submit"
              className="rounded-full bg-maroon px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-maroon-deep"
            >
              Add category
            </button>
          </form>
        </div>

        <div className="space-y-2">
          {categories.map((category) => (
            <details
              key={category.id}
              className="rounded-2xl border border-maroon/10 bg-white p-4"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-cream-deep text-lg">
                    {category.emoji}
                  </span>
                  <span>
                    <span className="block font-display text-base font-bold text-maroon-deep">
                      {category.name}
                    </span>
                    <span className="block text-xs text-ink-soft">
                      /{category.slug} · {counts[category.slug] ?? 0} products ·{" "}
                      {category.active ? "visible" : "hidden"}
                    </span>
                  </span>
                </span>
                <span className="text-xs font-bold text-maroon">Edit</span>
              </summary>

              <form action={saveCategoryAction} className="mt-4 grid gap-3">
                <input type="hidden" name="id" value={category.id} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                      Name
                    </span>
                    <input name="name" defaultValue={category.name} className={inputClass} />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                      Emoji
                    </span>
                    <input name="emoji" defaultValue={category.emoji} className={inputClass} />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Tagline
                  </span>
                  <input name="tagline" defaultValue={category.tagline} className={inputClass} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Replace image
                  </span>
                  <input
                    type="file"
                    name="imageFile"
                    accept="image/*"
                    className="w-full rounded-xl border border-maroon/20 bg-cream px-2 py-1.5 text-xs file:mr-2 file:rounded-full file:border-0 file:bg-maroon file:px-3 file:py-1 file:text-xs file:font-bold file:text-cream"
                  />
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-ink-soft">
                  <input
                    type="checkbox"
                    name="active"
                    defaultChecked={category.active}
                    className="size-4 accent-maroon"
                  />
                  Visible in shop
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="submit"
                    className="rounded-full bg-maroon px-4 py-2 text-xs font-bold text-cream transition hover:bg-maroon-deep"
                  >
                    Save category
                  </button>
                  <Link
                    href={`/catalogue?category=${category.slug}`}
                    className="rounded-full border border-maroon/25 px-4 py-2 text-xs font-bold text-maroon-deep transition hover:bg-cream-deep"
                  >
                    View in shop
                  </Link>
                </div>
              </form>

              <form action={deleteCategoryAction} className="mt-2">
                <input type="hidden" name="id" value={category.id} />
                <button
                  type="submit"
                  className="rounded-full border border-rose/40 px-4 py-1.5 text-xs font-bold text-rose transition hover:bg-rose/10"
                >
                  Delete category
                </button>
              </form>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
