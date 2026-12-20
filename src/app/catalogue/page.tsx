import Link from "next/link";
import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { getSettings } from "@/lib/settings";
import { getCategories, getCategoryCounts, getProducts, type SortKey } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All Products",
  description:
    "Browse the Sureka Chunri catalogue — chunri, Laddu Gopal poshak, Ganesh & Lakshmi idols, malas, aasan, sindoor, roli, moli, kapoor, dhoop, agarbatti and puja samagri.",
};

type Props = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    collection?: string;
    sort?: string;
  }>;
};

const collections = [
  { key: "", label: "All products" },
  { key: "featured", label: "Featured" },
  { key: "best", label: "Best sellers" },
  { key: "new", label: "New arrivals" },
  { key: "festive", label: "Festive" },
];

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured first" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "name", label: "Name: A to Z" },
  { key: "newest", label: "Newest first" },
];

export default async function CataloguePage({ searchParams }: Props) {
  const params = await searchParams;
  const q = (params.q ?? "").trim();
  const category = params.category ?? "all";
  const collection = params.collection ?? "";
  const sort = (params.sort ?? "featured") as SortKey;

  const settings = await getSettings();
  const [categories, counts, products] = await Promise.all([
    getCategories(),
    getCategoryCounts(),
    getProducts({
      q,
      category,
      collection: (collection || undefined) as
        | "featured"
        | "best"
        | "new"
        | "festive"
        | undefined,
      sort,
    }),
  ]);

  const activeCategory = categories.find((item) => item.slug === category);
  const activeCollection = collections.find((item) => item.key === collection);
  const totalItems = Object.values(counts).reduce((sum, value) => sum + value, 0);

  const buildHref = (overrides: Record<string, string | undefined>) => {
    const next = new URLSearchParams();
    const merged = { q, category, collection, sort, ...overrides };
    if (merged.q) next.set("q", merged.q);
    if (merged.category && merged.category !== "all") next.set("category", merged.category);
    if (merged.collection) next.set("collection", merged.collection);
    if (merged.sort && merged.sort !== "featured") next.set("sort", merged.sort);
    const query = next.toString();
    return query ? `/catalogue?${query}` : "/catalogue";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="text-xs font-medium text-ink-soft">
        <Link href="/" className="hover:text-maroon">
          Home
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-maroon-deep">Shop</span>
      </nav>

      <header className="mt-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
          {totalItems} products · {categories.length} categories
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-maroon-deep">
          {activeCategory ? activeCategory.name : (activeCollection?.label ?? "All products")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          {activeCategory
            ? activeCategory.tagline
            : "Fixed retail prices, pack sizes and photos are added by the shop. Items without a price show “Price on request” — nothing is charged online."}
        </p>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-4">
          <form action="/catalogue" method="get" className="rounded-2xl border border-maroon/10 bg-white p-4">
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Search
              </span>
              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder="chunri, mala, kapoor…"
                className="w-full rounded-xl border border-maroon/20 bg-cream px-3 py-2 text-sm outline-none focus:border-maroon"
              />
            </label>
            {category !== "all" ? <input type="hidden" name="category" value={category} /> : null}
            {collection ? <input type="hidden" name="collection" value={collection} /> : null}
            {sort !== "featured" ? <input type="hidden" name="sort" value={sort} /> : null}
            <button
              type="submit"
              className="mt-3 w-full rounded-xl bg-maroon px-3 py-2 text-sm font-bold text-cream transition hover:bg-maroon-deep"
            >
              Search
            </button>
          </form>

          <div className="rounded-2xl border border-maroon/10 bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
              Categories
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <Link
                  href={buildHref({ category: "all" })}
                  className={`flex items-center justify-between rounded-lg px-2 py-1.5 transition ${
                    category === "all"
                      ? "bg-maroon text-cream"
                      : "text-ink-soft hover:bg-cream-deep hover:text-maroon-deep"
                  }`}
                >
                  All items
                  <span className="text-xs">{totalItems}</span>
                </Link>
              </li>
              {categories.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={buildHref({ category: item.slug })}
                    className={`flex items-center justify-between rounded-lg px-2 py-1.5 transition ${
                      category === item.slug
                        ? "bg-maroon text-cream"
                        : "text-ink-soft hover:bg-cream-deep hover:text-maroon-deep"
                    }`}
                  >
                    <span className="truncate">
                      <span aria-hidden className="mr-1">
                        {item.emoji}
                      </span>
                      {item.name}
                    </span>
                    <span className="text-xs">{counts[item.slug] ?? 0}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-maroon/10 bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
              Collections
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {collections.map((item) => (
                <Link
                  key={item.key || "all"}
                  href={buildHref({ collection: item.key })}
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                    collection === item.key
                      ? "border-maroon bg-maroon text-cream"
                      : "border-maroon/20 text-ink-soft hover:border-maroon/40"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-gold/50 bg-gold-soft/25 p-4 text-xs leading-relaxed text-ink-soft">
            <p className="font-bold text-maroon-deep">Need help choosing?</p>
            <p className="mt-1">
              Message the shop on WhatsApp and we will help you build a pooja list.
            </p>
            <a
              href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`Hello ${settings.shopName}, I need help choosing puja products.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-bold text-leaf underline underline-offset-4"
            >
              💬 {settings.phone}
            </a>
          </div>
        </aside>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-maroon/10 bg-white px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
              {products.length} product{products.length === 1 ? "" : "s"}
              {q ? ` for “${q}”` : ""}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                Sort
              </span>
              {sortOptions.map((option) => (
                <Link
                  key={option.key}
                  href={buildHref({ sort: option.key })}
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                    sort === option.key
                      ? "border-maroon bg-maroon text-cream"
                      : "border-maroon/20 text-ink-soft hover:border-maroon/40"
                  }`}
                >
                  {option.label}
                </Link>
              ))}
            </div>
          </div>

          {products.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-maroon/25 bg-white p-10 text-center">
              <p className="text-4xl" aria-hidden>
                🪔
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-maroon-deep">
                No products matched
              </h2>
              <p className="mt-2 text-sm text-ink-soft">
                Try a different search, or ask the shop on WhatsApp for availability.
              </p>
              <Link
                href="/catalogue"
                className="mt-5 inline-flex rounded-full bg-maroon px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-maroon-deep"
              >
                Show all products
              </Link>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  categoryName={
                    categories.find((item) => item.slug === product.categorySlug)?.name ??
                    product.categorySlug
                  }
                  whatsapp={settings.whatsapp}
                  shopName={settings.shopName}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
