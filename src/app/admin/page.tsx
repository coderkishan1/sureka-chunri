import Link from "next/link";
import type { Metadata } from "next";
import { setOrderStatusAction } from "@/app/admin/actions";
import { formatDate, formatINR } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import {
  getCatalogueStats,
  getCategories,
  getOrderStats,
  getOrders,
  getProducts,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop Admin",
  description: "Manage Sureka Chunri products, categories, settings and WhatsApp orders.",
};

const statuses = ["new", "confirmed", "packed", "delivered", "cancelled"];

const statusStyle: Record<string, string> = {
  new: "bg-saffron/15 text-saffron",
  confirmed: "bg-leaf/15 text-leaf",
  packed: "bg-maroon/10 text-maroon",
  delivered: "bg-leaf/20 text-leaf",
  cancelled: "bg-rose/15 text-rose",
};

export default async function AdminDashboard() {
  const [settings, stats, orderStats, orders, catalogue, categories, products] =
    await Promise.all([
      getSettings(),
      getOrderStats(),
      getOrderStats(),
      getOrders(25),
      getCatalogueStats(),
      getCategories({ includeInactive: true }),
      getProducts({ includeInactive: true, limit: 500 }),
    ]);

  const cards = [
    { label: "Products", value: String(catalogue.products), hint: `${catalogue.placeholders} placeholder listings` },
    { label: "Categories", value: String(categories.length), hint: `${catalogue.priced} priced products` },
    { label: "WhatsApp orders", value: String(orderStats.total), hint: `${orderStats.newCount} awaiting confirmation` },
    {
      label: "Order value (sample)",
      value: formatINR(orderStats.totalValue),
      hint: "Includes ₹50 delivery per order",
    },
  ];

  const lowStock = products.filter((product) => product.active && product.stock === 0).length;

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-maroon/10 bg-white p-5 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
              {card.label}
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-maroon">{card.value}</p>
            <p className="text-xs text-ink-soft">{card.hint}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-maroon/10 bg-white p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-maroon-deep">
              Recent WhatsApp orders
            </h2>
            <Link href="/cart" className="text-xs font-bold text-maroon underline underline-offset-4">
              Test checkout →
            </Link>
          </div>

          {orders.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-maroon/25 bg-cream p-5 text-sm text-ink-soft">
              No orders yet. Add a product to the cart, fill in the checkout form and
              confirm on WhatsApp — the order will appear here with its reference number.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {orders.map((order) => (
                <li key={order.id} className="rounded-xl border border-maroon/10 bg-cream p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-maroon-deep">
                          {order.reference}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                            statusStyle[order.status] ?? statusStyle.new
                          }`}
                        >
                          {order.status}
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-soft">
                          {order.paymentMethod === "upi" ? "UPI QR" : "COD"}
                        </span>
                        {order.pricePending ? (
                          <span className="rounded-full bg-gold-soft/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-maroon-deep">
                            price to confirm
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-sm font-bold text-maroon-deep">
                        {order.customerName} · {order.phone}
                      </p>
                      <p className="text-xs text-ink-soft">{order.address}</p>
                      <p className="mt-1 text-xs text-ink-soft">
                        {order.items.map((item) => `${item.qty}× ${item.name}`).join(", ")}
                      </p>
                      {order.notes ? (
                        <p className="mt-1 text-xs italic text-ink-soft">“{order.notes}”</p>
                      ) : null}
                    </div>
                    <div className="text-right">
                      <p className="font-display text-lg font-bold text-maroon">
                        {order.pricePending ? "To confirm" : formatINR(order.totalPaise)}
                      </p>
                      <p className="text-[10px] uppercase tracking-wide text-ink-soft">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                  </div>

                  <form action={setOrderStatusAction} className="mt-2 flex items-center gap-2">
                    <input type="hidden" name="id" value={order.id} />
                    <select
                      name="status"
                      defaultValue={order.status}
                      className="rounded-full border border-maroon/20 bg-white px-3 py-1.5 text-xs font-bold text-maroon-deep outline-none focus:border-maroon"
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="rounded-full bg-maroon px-3 py-1.5 text-xs font-bold text-cream transition hover:bg-maroon-deep"
                    >
                      Update
                    </button>
                    <a
                      href={`https://wa.me/${order.phone.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-leaf/40 px-3 py-1.5 text-xs font-bold text-leaf transition hover:bg-leaf/10"
                    >
                      WhatsApp customer
                    </a>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-maroon/10 bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-maroon-deep">
              Catalogue health
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              <li className="flex justify-between">
                <span>Active products</span>
                <strong className="text-maroon">
                  {products.filter((product) => product.active).length}
                </strong>
              </li>
              <li className="flex justify-between">
                <span>With fixed price</span>
                <strong className="text-maroon">{catalogue.priced}</strong>
              </li>
              <li className="flex justify-between">
                <span>Placeholder photos</span>
                <strong className="text-maroon">
                  {products.filter((product) => !product.imageUrl).length}
                </strong>
              </li>
              <li className="flex justify-between">
                <span>Zero stock entries</span>
                <strong className="text-maroon">{lowStock}</strong>
              </li>
            </ul>
            <Link
              href="/admin/products"
              className="mt-4 inline-flex w-full justify-center rounded-full bg-maroon px-4 py-2 text-xs font-bold text-cream transition hover:bg-maroon-deep"
            >
              Manage products
            </Link>
          </div>

          <div className="rounded-2xl border border-maroon/10 bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-maroon-deep">
              Shop snapshot
            </h2>
            <dl className="mt-3 space-y-2 text-xs text-ink-soft">
              <div>
                <dt className="font-bold uppercase tracking-wide">Name</dt>
                <dd>{settings.shopName}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wide">Address</dt>
                <dd>{settings.address}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wide">WhatsApp</dt>
                <dd>{settings.phone}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wide">Delivery</dt>
                <dd>
                  {settings.deliveryArea} · ₹{Math.round(settings.deliveryChargePaise / 100)}
                </dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wide">UPI QR</dt>
                <dd>{settings.upiQr.startsWith("data:") ? "Uploaded image" : settings.upiQr}</dd>
              </div>
            </dl>
            <Link
              href="/admin/settings"
              className="mt-4 inline-flex w-full justify-center rounded-full border border-maroon/25 px-4 py-2 text-xs font-bold text-maroon-deep transition hover:bg-cream-deep"
            >
              Edit shop settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
