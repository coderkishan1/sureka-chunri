import Link from "next/link";
import type { Metadata } from "next";
import { saveSettingsAction } from "@/app/admin/actions";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Shop Settings" };

type Props = { searchParams: Promise<{ saved?: string }> };

const inputClass =
  "w-full rounded-xl border border-maroon/20 bg-cream px-3 py-2 text-sm outline-none focus:border-maroon";

export default async function AdminSettingsPage({ searchParams }: Props) {
  const params = await searchParams;
  const settings = await getSettings();

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-maroon-deep">
        Shop settings
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        Update the shop identity, delivery details, UPI QR code and Google Maps pin.
        Changes appear across the storefront immediately.
      </p>

      {params.saved ? (
        <p className="mt-4 rounded-xl border border-leaf/40 bg-leaf/10 px-4 py-2.5 text-sm font-bold text-leaf">
          Settings saved.
        </p>
      ) : null}

      <form action={saveSettingsAction} className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-maroon/10 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-maroon-deep">
            Shop identity
          </h2>
          <div className="mt-4 grid gap-3">
            <Field label="Shop name">
              <input name="shopName" defaultValue={settings.shopName} className={inputClass} />
            </Field>
            <Field label="Tagline">
              <input name="tagline" defaultValue={settings.tagline} className={inputClass} />
            </Field>
            <Field label="Announcement bar text">
              <input
                name="announcement"
                defaultValue={settings.announcement}
                className={inputClass}
              />
            </Field>
            <Field label="Address">
              <textarea
                name="address"
                rows={2}
                defaultValue={settings.address}
                className={inputClass}
              />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Phone">
                <input name="phone" defaultValue={settings.phone} className={inputClass} />
              </Field>
              <Field label="WhatsApp number (with country code)">
                <input
                  name="whatsapp"
                  defaultValue={settings.whatsapp}
                  placeholder="917903263330"
                  className={inputClass}
                />
              </Field>
            </div>
            <Field label="Opening hours">
              <input name="hours" defaultValue={settings.hours} className={inputClass} />
            </Field>
            <Field label="Return / exchange policy">
              <textarea
                name="returnsPolicy"
                rows={2}
                defaultValue={settings.returnsPolicy}
                className={inputClass}
              />
            </Field>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-maroon/10 bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-maroon-deep">
              Delivery &amp; payment
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Delivery area">
                <input
                  name="deliveryArea"
                  defaultValue={settings.deliveryArea}
                  className={inputClass}
                />
              </Field>
              <Field label="Delivery charge (₹)">
                <input
                  name="deliveryCharge"
                  defaultValue={String(settings.deliveryChargePaise / 100)}
                  className={inputClass}
                />
              </Field>
              <Field label="Minimum order quantity">
                <input
                  name="minOrderQty"
                  type="number"
                  min={1}
                  defaultValue={settings.minOrderQty}
                  className={inputClass}
                />
              </Field>
              <Field label="UPI ID (optional)">
                <input
                  name="upiId"
                  defaultValue={settings.upiId}
                  placeholder="shop@upi"
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="mt-4">
              <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                UPI QR code
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={settings.upiQr}
                  alt="Current UPI QR code"
                  className="size-28 rounded-xl border border-maroon/10 bg-white object-contain p-1"
                />
                <div className="flex-1">
                  <input
                    type="file"
                    name="upiQrFile"
                    accept="image/*"
                    className="w-full rounded-xl border border-maroon/20 bg-cream px-2 py-1.5 text-xs file:mr-2 file:rounded-full file:border-0 file:bg-maroon file:px-3 file:py-1 file:text-xs file:font-bold file:text-cream"
                  />
                  <input
                    name="upiQr"
                    defaultValue={settings.upiQr.startsWith("data:") ? "" : settings.upiQr}
                    placeholder="…or paste an image URL"
                    className={`${inputClass} mt-2`}
                  />
                  <p className="mt-1 text-[11px] text-ink-soft">
                    Upload the shop’s real UPI QR (JPG/PNG, max 1.5 MB). Until then a
                    placeholder is shown.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-maroon/10 bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-maroon-deep">
              Google Maps location
            </h2>
            <div className="mt-3">
              <Field label="Map search query or place name">
                <input
                  name="mapQuery"
                  defaultValue={settings.mapQuery}
                  className={inputClass}
                />
              </Field>
              <p className="mt-1 text-[11px] text-ink-soft">
                Paste the shop’s Google Maps place name or address. The map on the home
                and contact pages uses this value.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="rounded-full bg-maroon px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-maroon-deep"
            >
              Save settings
            </button>
            <Link
              href="/"
              className="rounded-full border border-maroon/25 px-5 py-2.5 text-sm font-bold text-maroon-deep transition hover:bg-cream-deep"
            >
              View storefront
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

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
