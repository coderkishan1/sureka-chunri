"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { formatINR } from "@/lib/format";
import type { ShopSettings } from "@/lib/settings";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";
import { toOrderItems } from "@/lib/cart";

type SubmitState =
  | { status: "idle" }
  | { status: "saving" }
  | {
      status: "success";
      reference: string;
      totalPaise: number;
      pricePending: boolean;
      whatsappMessage: string;
      paymentMethod: "upi" | "cod";
    }
  | { status: "error"; message: string };

const emptyForm = {
  customerName: "",
  phone: "",
  address: "",
  paymentMethod: "upi" as "upi" | "cod",
  notes: "",
};

export function CartClient({ settings }: { settings: ShopSettings }) {
  const {
    lines,
    hydrated,
    count,
    subtotalPaise,
    deliveryPaise,
    totalPaise,
    pricePending,
    setQty,
    remove,
    clear,
  } = useCart();

  const [form, setForm] = useState(emptyForm);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  const message = useMemo(
    () =>
      buildOrderMessage({
        reference: "DRAFT",
        items: toOrderItems(lines),
        subtotalPaise,
        deliveryPaise,
        totalPaise,
        pricePending,
        customerName: form.customerName || "Customer",
        phone: form.phone || "Mobile",
        address: form.address || "Katihar address",
        paymentMethod: form.paymentMethod === "upi" ? "UPI QR" : "Cash on Delivery",
        notes: form.notes || null,
        shopName: settings.shopName,
        deliveryArea: settings.deliveryArea,
        returnsPolicy: settings.returnsPolicy,
      }),
    [lines, subtotalPaise, deliveryPaise, totalPaise, pricePending, form, settings],
  );

  function update<K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      if (!current[key as string]) return current;
      const next = { ...current };
      delete next[key as string];
      return next;
    });
  }

  function validate() {
    const errors: Record<string, string> = {};
    if (form.customerName.trim().length < 2) errors.customerName = "Please share your name.";
    if (!/^[0-9+\-\s()]{10,15}$/.test(form.phone.trim()))
      errors.phone = "Enter a valid 10-digit mobile number.";
    if (form.address.trim().length < 10)
      errors.address = "Please share your full Katihar delivery address.";
    if (lines.length === 0) errors.items = "Your cart is empty.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleConfirm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setState({ status: "saving" });
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.customerName.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          paymentMethod: form.paymentMethod,
          notes: form.notes.trim(),
          items: toOrderItems(lines),
          subtotalPaise,
          deliveryPaise,
          totalPaise,
          pricePending,
        }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        reference?: string;
        totalPaise?: number;
      };
      if (!response.ok || !data.ok || !data.reference) {
        setState({ status: "error", message: data.error ?? "Something went wrong." });
        return;
      }

      const finalMessage = buildOrderMessage({
        reference: data.reference,
        items: toOrderItems(lines),
        subtotalPaise,
        deliveryPaise,
        totalPaise,
        pricePending,
        customerName: form.customerName.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        paymentMethod: form.paymentMethod === "upi" ? "UPI QR" : "Cash on Delivery",
        notes: form.notes.trim() || null,
        shopName: settings.shopName,
        deliveryArea: settings.deliveryArea,
        returnsPolicy: settings.returnsPolicy,
      });

      window.open(whatsappUrl(finalMessage, settings.whatsapp), "_blank", "noopener");
      setState({
        status: "success",
        reference: data.reference,
        totalPaise: data.totalPaise ?? totalPaise,
        pricePending,
        whatsappMessage: finalMessage,
        paymentMethod: form.paymentMethod,
      });
      clear();
      setForm(emptyForm);
    } catch {
      setState({
        status: "error",
        message: "Network error — the order was not saved. Please try again.",
      });
    }
  }

  if (state.status === "success") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-[2rem] border border-leaf/30 bg-white p-8 text-center shadow-soft">
          <p className="text-5xl" aria-hidden>
            🙏
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-maroon-deep">
            Order prepared for WhatsApp
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Your order was saved with reference{" "}
            <strong className="text-maroon">{state.reference}</strong>. If WhatsApp did
            not open automatically, tap the button below to send it to the shop.
          </p>
          <div className="mt-5 rounded-2xl border border-maroon/15 bg-cream p-5 text-left text-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-saffron">
              Order summary
            </p>
            <p className="mt-1 text-ink-soft">
              {state.pricePending
                ? "Total to be confirmed by the shop on WhatsApp."
                : `Total payable: ${formatINR(state.totalPaise)} (including delivery)`}
            </p>
            <p className="mt-1 text-ink-soft">
              Payment: {state.paymentMethod === "upi" ? "UPI QR" : "Cash on Delivery"} ·
              Delivery: {settings.deliveryArea}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappUrl(state.whatsappMessage, settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-leaf px-5 py-3 text-sm font-bold text-white transition hover:bg-leaf/90"
            >
              💬 Open WhatsApp again
            </a>
            <Link
              href="/catalogue"
              className="rounded-full border border-maroon/25 px-5 py-3 text-sm font-bold text-maroon-deep transition hover:bg-cream-deep"
            >
              Continue shopping
            </Link>
            <Link
              href="/admin"
              className="rounded-full border border-maroon/25 px-5 py-3 text-sm font-bold text-maroon-deep transition hover:bg-cream-deep"
            >
              View in shop admin
            </Link>
          </div>
          <p className="mt-5 text-xs text-ink-soft">
            No online payment has been taken. The shop will confirm prices and delivery
            on WhatsApp.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-28 sm:px-6">
      <nav className="text-xs font-medium text-ink-soft">
        <Link href="/" className="hover:text-maroon">
          Home
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-maroon-deep">Cart &amp; checkout</span>
      </nav>

      <header className="mt-4">
        <h1 className="font-display text-4xl font-semibold text-maroon-deep">
          Your cart
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Review your items, add your Katihar delivery details and confirm the order on
          WhatsApp. Delivery is {settings.deliveryArea} only with a flat ₹
          {Math.round(settings.deliveryChargePaise / 100)} charge.
        </p>
      </header>

      {!hydrated ? (
        <div className="mt-8 space-y-3">
          {[0, 1, 2].map((row) => (
            <div key={row} className="h-24 animate-pulse rounded-2xl bg-cream-deep" />
          ))}
        </div>
      ) : lines.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-maroon/25 bg-white p-10 text-center">
          <p className="text-5xl" aria-hidden>
            🛒
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-maroon-deep">
            Your cart is empty
          </h2>
          <p className="mt-2 text-sm text-ink-soft">
            Browse chunri, poshak, idols, malas and puja samagri to get started.
          </p>
          <Link
            href="/catalogue"
            className="mt-5 inline-flex rounded-full bg-maroon px-6 py-3 text-sm font-bold text-cream transition hover:bg-maroon-deep"
          >
            Start shopping →
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            <div className="rounded-2xl border border-maroon/10 bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-maroon-deep">
                  Items ({count})
                </h2>
                <button
                  type="button"
                  onClick={clear}
                  className="text-xs font-bold text-ink-soft underline underline-offset-4 hover:text-maroon"
                >
                  Clear cart
                </button>
              </div>

              <ul className="mt-4 divide-y divide-maroon/10">
                {lines.map((line) => (
                  <li key={line.slug} className="flex items-center gap-3 py-3">
                    <Link
                      href={`/product/${line.slug}`}
                      className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-cream-deep text-2xl"
                    >
                      🪔
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/product/${line.slug}`}
                        className="block truncate text-sm font-bold text-maroon-deep hover:underline"
                      >
                        {line.name}
                      </Link>
                      <p className="text-xs text-ink-soft">
                        {line.sizeLabel || "Standard"} ·{" "}
                        {line.pricePaise === null ? "Price on request" : formatINR(line.pricePaise)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full border border-maroon/20 bg-cream px-1">
                      <button
                        type="button"
                        onClick={() => setQty(line.slug, line.qty - 1)}
                        className="grid size-7 place-items-center rounded-full text-base font-bold text-maroon transition hover:bg-white"
                        aria-label={`Decrease ${line.name}`}
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-maroon-deep">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(line.slug, line.qty + 1)}
                        className="grid size-7 place-items-center rounded-full text-base font-bold text-maroon transition hover:bg-white"
                        aria-label={`Increase ${line.name}`}
                      >
                        +
                      </button>
                    </div>
                    <p className="w-24 shrink-0 text-right text-sm font-bold text-maroon">
                      {line.pricePaise === null
                        ? "On request"
                        : formatINR(line.pricePaise * line.qty)}
                    </p>
                    <button
                      type="button"
                      onClick={() => remove(line.slug)}
                      className="grid size-7 shrink-0 place-items-center rounded-full text-ink-soft transition hover:bg-cream-deep hover:text-maroon"
                      aria-label={`Remove ${line.name}`}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>

              <Link
                href="/catalogue"
                className="mt-3 inline-block text-xs font-bold text-maroon underline underline-offset-4"
              >
                ← Continue shopping
              </Link>
            </div>

            <form
              onSubmit={handleConfirm}
              className="rounded-2xl border border-maroon/10 bg-white p-5 shadow-soft"
            >
              <h2 className="font-display text-xl font-semibold text-maroon-deep">
                Delivery details
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Delivery is available in {settings.deliveryArea} only. We will confirm
                the order and delivery slot on WhatsApp.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Full name" error={fieldErrors.customerName}>
                  <input
                    value={form.customerName}
                    onChange={(event) => update("customerName", event.target.value)}
                    placeholder="Your name"
                    className={inputClass(fieldErrors.customerName)}
                  />
                </Field>
                <Field label="Mobile number" error={fieldErrors.phone}>
                  <input
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    placeholder="10-digit mobile number"
                    inputMode="tel"
                    className={inputClass(fieldErrors.phone)}
                  />
                </Field>
              </div>

              <div className="mt-4">
                <Field
                  label={`Delivery address (${settings.deliveryArea})`}
                  error={fieldErrors.address}
                >
                  <textarea
                    value={form.address}
                    onChange={(event) => update("address", event.target.value)}
                    rows={3}
                    placeholder="House / street / landmark / area, Katihar"
                    className={inputClass(fieldErrors.address)}
                  />
                </Field>
              </div>

              <div className="mt-4">
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  Payment method
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => update("paymentMethod", "upi")}
                    className={`rounded-xl border p-3 text-left transition ${
                      form.paymentMethod === "upi"
                        ? "border-maroon bg-cream-deep"
                        : "border-maroon/15 bg-white hover:border-maroon/40"
                    }`}
                  >
                    <span className="block text-sm font-bold text-maroon-deep">
                      📱 UPI QR
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-soft">
                      Scan the shop QR after confirming on WhatsApp
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => update("paymentMethod", "cod")}
                    className={`rounded-xl border p-3 text-left transition ${
                      form.paymentMethod === "cod"
                        ? "border-maroon bg-cream-deep"
                        : "border-maroon/15 bg-white hover:border-maroon/40"
                    }`}
                  >
                    <span className="block text-sm font-bold text-maroon-deep">
                      💵 Cash on Delivery
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-soft">
                      Pay the delivery person in Katihar
                    </span>
                  </button>
                </div>
              </div>

              {form.paymentMethod === "upi" ? (
                <div className="mt-4 flex flex-col items-center gap-3 rounded-xl border border-gold/50 bg-gold-soft/20 p-4 sm:flex-row">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={settings.upiQr}
                    alt="Sureka Chunri UPI QR code"
                    className="size-32 rounded-lg border border-maroon/10 bg-white object-contain p-1"
                  />
                  <div className="text-center text-xs text-ink-soft sm:text-left">
                    <p className="font-bold text-maroon-deep">Scan to pay by UPI</p>
                    <p className="mt-1">
                      {settings.upiId
                        ? `UPI ID: ${settings.upiId}`
                        : "The shop will share the UPI ID on WhatsApp."}
                    </p>
                    <p className="mt-1">
                      Payment is verified manually by the shop — no automatic
                      confirmation is shown on this site.
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="mt-4">
                <Field label="Order notes (optional)" error={fieldErrors.notes}>
                  <textarea
                    value={form.notes}
                    onChange={(event) => update("notes", event.target.value)}
                    rows={2}
                    placeholder="Delivery instructions, pooja date, gift packing…"
                    className={inputClass(fieldErrors.notes)}
                  />
                </Field>
              </div>

              {fieldErrors.items ? (
                <p className="mt-3 rounded-xl bg-rose/10 px-3 py-2 text-xs font-bold text-rose">
                  {fieldErrors.items}
                </p>
              ) : null}
              {state.status === "error" ? (
                <p className="mt-3 rounded-xl bg-rose/10 px-3 py-2 text-xs font-bold text-rose">
                  {state.message}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={state.status === "saving"}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-leaf px-6 py-3.5 text-sm font-bold text-white transition hover:bg-leaf/90 disabled:opacity-60"
              >
                {state.status === "saving"
                  ? "Preparing order…"
                  : "💬 Confirm order on WhatsApp"}
              </button>
              <p className="mt-2 text-center text-[11px] text-ink-soft">
                Your order is saved with a reference number and sent to the shop on
                WhatsApp. No online payment is taken.
              </p>
            </form>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-maroon/15 bg-maroon-deep p-6 text-cream shadow-soft">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                Order summary
              </p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-cream/70">Items subtotal</dt>
                  <dd>{pricePending ? "To be confirmed" : formatINR(subtotalPaise)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-cream/70">
                    Delivery ({settings.deliveryArea})
                  </dt>
                  <dd>{formatINR(deliveryPaise)}</dd>
                </div>
                <div className="flex justify-between border-t border-cream/15 pt-2 text-base font-bold">
                  <dt>Total</dt>
                  <dd className="text-gold">
                    {pricePending ? "Confirm on WhatsApp" : formatINR(totalPaise)}
                  </dd>
                </div>
              </dl>
              {pricePending ? (
                <p className="mt-3 rounded-lg bg-cream/10 px-3 py-2 text-[11px] text-cream/80">
                  Some items have no fixed price yet. The shop will confirm the final
                  amount on WhatsApp.
                </p>
              ) : null}
              <p className="mt-3 text-[11px] text-cream/60">
                Minimum order: {settings.minOrderQty} item · Payment: UPI QR or Cash on
                Delivery
              </p>
            </div>

            <details className="rounded-2xl border border-maroon/10 bg-white p-5 text-xs">
              <summary className="cursor-pointer font-display text-base font-bold text-maroon-deep">
                Preview WhatsApp message
              </summary>
              <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap font-sans text-[11px] leading-relaxed text-ink-soft">
                {message}
              </pre>
            </details>

            <div className="rounded-2xl border border-maroon/10 bg-white p-5 text-xs leading-relaxed text-ink-soft">
              <p className="font-display text-base font-bold text-maroon-deep">
                Delivery &amp; returns
              </p>
              <ul className="mt-2 space-y-1.5">
                <li>🚚 Delivery area: {settings.deliveryArea}</li>
                <li>💸 Delivery charge: ₹{Math.round(settings.deliveryChargePaise / 100)}</li>
                <li>🕘 Shop hours: {settings.hours}</li>
                <li>↩️ {settings.returnsPolicy}</li>
                <li>💳 Payment: UPI QR &amp; Cash on Delivery</li>
              </ul>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-xl border bg-cream px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink-soft/50 focus:border-maroon ${
    error ? "border-rose" : "border-maroon/20"
  }`;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
        {label}
      </span>
      {children}
      {error ? (
        <span className="mt-1 block text-[11px] font-bold text-rose">{error}</span>
      ) : null}
    </label>
  );
}
