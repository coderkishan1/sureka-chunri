import Link from "next/link";
import type { ReactNode } from "react";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-maroon/15 bg-maroon-deep px-5 py-4 text-cream">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
            Sureka Chunri · shop admin
          </p>
          <p className="font-display text-xl font-bold">Manage catalogue &amp; orders</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="rounded-full border border-cream/30 px-4 py-2 text-xs font-bold text-cream transition hover:bg-cream/10"
          >
            ← View store
          </Link>
          <Link
            href="/admin/products/new"
            className="rounded-full bg-gold px-4 py-2 text-xs font-bold text-maroon-deep transition hover:bg-gold-soft"
          >
            + Add product
          </Link>
        </div>
      </div>

      <nav className="mt-4 flex flex-wrap gap-1.5">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full border border-maroon/20 bg-white px-4 py-2 text-xs font-bold text-ink-soft transition hover:border-maroon hover:text-maroon-deep"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="mt-6">{children}</div>

      <p className="mt-8 rounded-xl border border-gold/50 bg-gold-soft/25 px-4 py-3 text-xs text-ink-soft">
        Demo admin: there is no login on this preview. Before going live, add
        authentication and restrict this area to shop staff.
      </p>
    </div>
  );
}
