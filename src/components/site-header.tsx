"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import type { ShopSettings } from "@/lib/settings";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalogue", label: "Shop All" },
  { href: "/catalogue?collection=festive", label: "Festive" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ settings }: { settings: ShopSettings }) {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-maroon-deep text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 text-[11px] font-medium sm:px-6">
          <p className="truncate">🪔 {settings.announcement}</p>
          <div className="flex items-center gap-4">
            <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-gold">
              📞 {settings.phone}
            </a>
            <span className="hidden sm:inline">🕘 {settings.hours}</span>
          </div>
        </div>
      </div>

      <div className="border-b border-maroon/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-maroon to-maroon-deep font-display text-lg font-bold text-gold shadow-soft">
              SC
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-bold tracking-tight text-maroon-deep sm:text-xl">
                {settings.shopName}
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-saffron sm:block">
                Puja &amp; Devotional Essentials
              </span>
            </span>
          </Link>

          <nav className="ml-4 hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const base = link.href.split("?")[0];
              const active = base === "/" ? pathname === "/" : pathname.startsWith(base);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-maroon text-cream"
                      : "text-ink-soft hover:bg-cream-deep hover:text-maroon-deep"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <form action="/catalogue" method="get" className="ml-auto hidden max-w-xs flex-1 md:block">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                name="q"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search chunri, mala, poshak…"
                className="w-full rounded-full border border-maroon/20 bg-white py-2 pl-9 pr-3 text-sm outline-none transition placeholder:text-ink-soft/60 focus:border-maroon"
              />
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden>
                🔍
              </span>
            </label>
          </form>

          <div className="ml-auto flex items-center gap-2 md:ml-2">
            <Link
              href="/cart"
              className="relative inline-flex items-center gap-2 rounded-full bg-saffron px-4 py-2 text-sm font-bold text-white shadow-soft transition hover:bg-saffron-deep"
            >
              <span aria-hidden>🛒</span>
              <span className="hidden sm:inline">Cart</span>
              <span className="grid min-w-5 place-items-center rounded-full bg-white/25 px-1.5 text-xs">
                {count}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label="Toggle navigation"
              className="grid size-10 place-items-center rounded-full border border-maroon/20 text-maroon transition hover:bg-cream-deep lg:hidden"
            >
              <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-maroon/10 bg-cream px-4 pb-4 pt-3 lg:hidden">
            <form action="/catalogue" method="get" className="mb-3 md:hidden">
              <input
                type="search"
                name="q"
                placeholder="Search products…"
                className="w-full rounded-full border border-maroon/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-maroon"
              />
            </form>
            <ul className="grid gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft transition hover:bg-cream-deep hover:text-maroon-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="block rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft transition hover:bg-cream-deep hover:text-maroon-deep"
                >
                  Shop Admin
                </Link>
              </li>
            </ul>
          </div>
        ) : null}
      </div>
    </header>
  );
}
