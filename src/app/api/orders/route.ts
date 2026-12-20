import { createOrder } from "@/lib/queries";
import { makeReference } from "@/lib/format";
import { orderSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Please check the form",
        field: parsed.error.issues[0]?.path.join("."),
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  try {
    const reference = makeReference("SC");
    const order = await createOrder({
      reference,
      customerName: data.customerName,
      phone: data.phone,
      address: data.address,
      notes: data.notes && data.notes.length > 0 ? data.notes : null,
      paymentMethod: data.paymentMethod,
      items: data.items,
      subtotalPaise: data.subtotalPaise,
      deliveryPaise: data.deliveryPaise,
      totalPaise: data.totalPaise,
      pricePending: data.pricePending,
    });

    return Response.json(
      {
        ok: true,
        reference: order.reference,
        id: order.id,
        totalPaise: order.totalPaise,
        createdAt: order.createdAt,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[api/orders] failed", error);
    return Response.json(
      { ok: false, error: "Could not save the order. Please try again." },
      { status: 500 },
    );
  }
}
