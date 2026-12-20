"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createCategory,
  createProduct,
  deleteCategory,
  deleteProduct,
  saveShopSettings,
  updateCategory,
  updateOrderStatus,
  updateProduct,
} from "@/lib/queries";
import { rupeesToPaise } from "@/lib/format";
import { productInputSchema, categoryInputSchema } from "@/lib/validation";
import { defaultSettings, type ShopSettings } from "@/lib/settings";

const MAX_IMAGE_BYTES = 1_500_000;

async function readImage(formData: FormData, field: string): Promise<string | null> {
  const file = formData.get(field);
  if (!(file instanceof File) || file.size === 0) return null;
  if (!file.type.startsWith("image/")) return null;
  if (file.size > MAX_IMAGE_BYTES) return null;
  const buffer = Buffer.from(await file.arrayBuffer());
  return `data:${file.type};base64,${buffer.toString("base64")}`;
}

function bool(formData: FormData, key: string) {
  const value = formData.get(key);
  return value === "on" || value === "true" || value === "1";
}

function str(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function saveProductAction(formData: FormData) {
  const idRaw = str(formData, "id");
  const id = idRaw ? Number(idRaw) : null;

  const uploaded = await readImage(formData, "imageFile");
  const imageUrl = uploaded ?? (str(formData, "imageUrl") || null);

  const parsed = productInputSchema.safeParse({
    name: str(formData, "name"),
    categorySlug: str(formData, "categorySlug"),
    sizeLabel: str(formData, "sizeLabel"),
    price: str(formData, "price"),
    description: str(formData, "description"),
    imageUrl: imageUrl ?? "",
    badge: str(formData, "badge"),
    featured: bool(formData, "featured"),
    bestSeller: bool(formData, "bestSeller"),
    newArrival: bool(formData, "newArrival"),
    festive: bool(formData, "festive"),
    active: bool(formData, "active"),
    stock: Number(str(formData, "stock") || "0"),
  });

  if (!parsed.success) {
    console.error("[admin] product validation failed", parsed.error.issues);
    redirect("/admin/products?error=invalid");
  }

  const data = parsed.data;
  const payload = {
    name: data.name,
    categorySlug: data.categorySlug,
    sizeLabel: data.sizeLabel,
    pricePaise: rupeesToPaise(data.price),
    description: data.description,
    imageUrl: data.imageUrl && data.imageUrl.length > 0 ? data.imageUrl : null,
    badge: data.badge.length > 0 ? data.badge : null,
    placeholder: bool(formData, "placeholder"),
    featured: data.featured,
    bestSeller: data.bestSeller,
    newArrival: data.newArrival,
    festive: data.festive,
    active: data.active,
    stock: Number.isFinite(data.stock) ? data.stock : 0,
  };

  if (id && Number.isFinite(id)) {
    await updateProduct(id, payload);
  } else {
    await createProduct(payload);
  }

  revalidatePath("/admin/products");
  revalidatePath("/catalogue");
  revalidatePath("/");
  redirect("/admin/products?saved=1");
}

export async function deleteProductAction(formData: FormData) {
  const id = Number(str(formData, "id"));
  if (Number.isFinite(id)) {
    await deleteProduct(id);
    revalidatePath("/admin/products");
    revalidatePath("/catalogue");
  }
}

export async function saveCategoryAction(formData: FormData) {
  const idRaw = str(formData, "id");
  const id = idRaw ? Number(idRaw) : null;
  const uploaded = await readImage(formData, "imageFile");

  const parsed = categoryInputSchema.safeParse({
    name: str(formData, "name"),
    tagline: str(formData, "tagline"),
    emoji: str(formData, "emoji") || "🪔",
    imageUrl: uploaded ?? str(formData, "imageUrl"),
    active: bool(formData, "active"),
  });

  if (!parsed.success) {
    redirect("/admin/categories?error=invalid");
  }

  const data = parsed.data;
  const payload = {
    name: data.name,
    tagline: data.tagline,
    emoji: data.emoji,
    imageUrl: data.imageUrl && data.imageUrl.length > 0 ? data.imageUrl : null,
    active: data.active,
  };

  if (id && Number.isFinite(id)) {
    await updateCategory(id, payload);
  } else {
    await createCategory(payload);
  }

  revalidatePath("/admin/categories");
  revalidatePath("/");
  revalidatePath("/catalogue");
  redirect("/admin/categories?saved=1");
}

export async function deleteCategoryAction(formData: FormData) {
  const id = Number(str(formData, "id"));
  if (Number.isFinite(id)) {
    await deleteCategory(id);
    revalidatePath("/admin/categories");
  }
}

export async function setOrderStatusAction(formData: FormData) {
  const id = Number(str(formData, "id"));
  const status = str(formData, "status");
  const allowed = ["new", "confirmed", "packed", "delivered", "cancelled"];
  if (Number.isFinite(id) && allowed.includes(status)) {
    await updateOrderStatus(id, status);
    revalidatePath("/admin");
  }
}

export async function saveSettingsAction(formData: FormData) {
  const uploadedQr = await readImage(formData, "upiQrFile");
  const deliveryCharge = rupeesToPaise(str(formData, "deliveryCharge")) ?? 0;

  const input: Partial<ShopSettings> = {
    shopName: str(formData, "shopName") || defaultSettings.shopName,
    tagline: str(formData, "tagline"),
    address: str(formData, "address"),
    phone: str(formData, "phone"),
    whatsapp: str(formData, "whatsapp").replace(/[^0-9]/g, ""),
    hours: str(formData, "hours"),
    deliveryArea: str(formData, "deliveryArea"),
    deliveryChargePaise: deliveryCharge,
    minOrderQty: Number(str(formData, "minOrderQty") || "1"),
    upiId: str(formData, "upiId"),
    upiQr: uploadedQr ?? str(formData, "upiQr") ?? defaultSettings.upiQr,
    mapQuery: str(formData, "mapQuery"),
    returnsPolicy: str(formData, "returnsPolicy"),
    announcement: str(formData, "announcement"),
  };

  await saveShopSettings(input);
  revalidatePath("/", "layout");
  redirect("/admin/settings?saved=1");
}
