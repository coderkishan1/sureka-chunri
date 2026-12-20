import Link from "next/link";
import type { Category } from "@/db/schema";

export function CategoryTile({
  category,
  count,
}: {
  category: Category;
  count: number;
}) {
  return (
    <Link
      href={`/catalogue?category=${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-maroon/10 bg-white shadow-soft transition hover:-translate-y-1 hover:border-gold hover:shadow-lift"
    >
      <div className="relative h-28 overflow-hidden bg-gradient-to-br from-cream-deep via-cream to-gold-soft/60">
        {category.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={category.imageUrl}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-4xl transition duration-500 group-hover:scale-110" aria-hidden>
              {category.emoji}
            </span>
          </div>
        )}
        <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-ink-soft">
          {count}
        </span>
      </div>
      <div className="p-3">
        <p className="font-display text-sm font-bold text-maroon-deep">{category.name}</p>
        <p className="mt-0.5 line-clamp-1 text-[11px] text-ink-soft">{category.tagline}</p>
      </div>
    </Link>
  );
}
