import Link from "next/link";
import type { Metadata } from "next";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Store Location",
  description:
    "Visit Sureka Chunri at Chaurasiya Complex, Mangal Bazar, Katihar, Bihar – 854105. Open 11 AM – 10 PM. Call or WhatsApp +91 7903263330.",
};

export default async function ContactPage() {
  const settings = await getSettings();
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.mapQuery)}`;

  const details = [
    { icon: "🏪", label: "Business", value: settings.shopName, note: "Religious & devotional products" },
    { icon: "📍", label: "Address", value: settings.address, note: "Shop location in Katihar" },
    { icon: "📞", label: "Phone / WhatsApp", value: settings.phone, note: "Call or message for orders" },
    { icon: "🕘", label: "Opening hours", value: settings.hours, note: "Open all days" },
    {
      icon: "🚚",
      label: "Delivery",
      value: `${settings.deliveryArea} · ₹${Math.round(settings.deliveryChargePaise / 100)}`,
      note: "Minimum order: 1 item",
    },
    { icon: "💳", label: "Payment", value: "UPI QR & Cash on Delivery", note: "No online gateway" },
  ];

  return (
    <div>
      <section className="mandala border-b border-maroon/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
            Contact
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-maroon-deep sm:text-5xl">
            Visit or message {settings.shopName}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            We are in the heart of Katihar, Bihar. Walk in during shop hours, call us, or
            send your pooja list on WhatsApp — we will help you put it together.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              phone={settings.whatsapp}
              message={`Hello ${settings.shopName}, I would like to place an order.`}
            >
              💬 WhatsApp {settings.phone}
            </WhatsAppButton>
            <a
              href={`tel:${settings.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-maroon/25 bg-white px-5 py-3 text-sm font-bold text-maroon-deep transition hover:bg-cream-deep"
            >
              📞 Call the shop
            </a>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-maroon/25 bg-white px-5 py-3 text-sm font-bold text-maroon-deep transition hover:bg-cream-deep"
            >
              🗺️ Get directions
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((detail) => (
            <div
              key={detail.label}
              className="rounded-2xl border border-maroon/10 bg-white p-5 shadow-soft"
            >
              <p className="text-2xl" aria-hidden>
                {detail.icon}
              </p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-saffron">
                {detail.label}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-maroon-deep">
                {detail.value}
              </p>
              <p className="mt-1 text-xs text-ink-soft">{detail.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="overflow-hidden rounded-[2rem] border border-maroon/15 bg-white shadow-soft">
            <iframe
              title={`${settings.shopName} location on Google Maps`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(settings.mapQuery)}&output=embed`}
              className="h-[340px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-maroon/10 px-5 py-4">
              <div>
                <p className="font-display text-base font-bold text-maroon-deep">
                  {settings.shopName}
                </p>
                <p className="text-xs text-ink-soft">{settings.address}</p>
              </div>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-maroon px-4 py-2 text-xs font-bold text-cream transition hover:bg-maroon-deep"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[2rem] border border-maroon/10 bg-white p-6">
              <h2 className="font-display text-2xl font-semibold text-maroon-deep">
                Ordering help
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-bold text-maroon">How do I order?</dt>
                  <dd className="text-ink-soft">
                    Add items to the cart, fill in your Katihar delivery details and tap
                    “Confirm order on WhatsApp”. The shop confirms availability and price.
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-maroon">How do I pay?</dt>
                  <dd className="text-ink-soft">
                    Scan the shop UPI QR shown at checkout, or choose Cash on Delivery.
                    Payment is verified by the shop — never by this website.
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-maroon">Where do you deliver?</dt>
                  <dd className="text-ink-soft">
                    {settings.deliveryArea} only, with a flat ₹
                    {Math.round(settings.deliveryChargePaise / 100)} delivery charge.
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-maroon">Can I return an item?</dt>
                  <dd className="text-ink-soft">{settings.returnsPolicy}</dd>
                </div>
              </dl>
              <Link
                href="/catalogue"
                className="mt-5 inline-flex rounded-full bg-saffron px-5 py-2.5 text-sm font-bold text-white transition hover:bg-saffron-deep"
              >
                Start shopping →
              </Link>
            </div>

            <div className="rounded-2xl border border-gold/50 bg-gold-soft/25 p-5 text-xs leading-relaxed text-ink-soft">
              <p className="font-bold text-maroon-deep">Map location</p>
              <p className="mt-1">
                The embedded map uses the shop address. The owner can update the map pin
                from Admin → Settings at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
