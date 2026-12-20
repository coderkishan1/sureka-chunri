import { and, asc, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import {
  categories,
  orders,
  products,
  type Category,
  type Order,
  type OrderItem,
  type Product,
} from "@/db/schema";
import { seedCategories, seedProducts } from "@/db/seed-data";
import { ensureSeeded } from "@/db/seed";
import { defaultSettings, saveSettings, type ShopSettings } from "@/lib/settings";

const fallbackCategories: Category[] = seedCategories.map((category, index) => ({
  id: index + 1,
  ...category,
  active: true,
}));

const fallbackProducts: Product[] = seedProducts.map((product, index) => ({
  id: index + 1,
  ...product,
  createdAt: new Date(),
}));

export type SortKey = "featured" | "price-asc" | "price-desc" | "name" | "newest";

export type ProductQuery = {
  q?: string;
  category?: string;
  collection?: "featured" | "best" | "new" | "festive";
  sort?: SortKey;
  limit?: number;
  includeInactive?: boolean;
};

function orderFor(sort: SortKey | undefined) {
  switch (sort) {
    case "price-asc":
      return [sql`${products.pricePaise} asc nulls last`, asc(products.sortOrder)];
    case "price-desc":
      return [sql`${products.pricePaise} desc nulls last`, asc(products.sortOrder)];
    case "name":
      return [asc(products.name)];
    case "newest":
      return [desc(products.createdAt), desc(products.id)];
    default:
      return [desc(products.featured), asc(products.sortOrder), asc(products.name)];
  }
}

export async function getCategories(options: { includeInactive?: boolean } = {}) {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(categories)
      .where(options.includeInactive ? undefined : eq(categories.active, true))
      .orderBy(asc(categories.sortOrder), asc(categories.name));
    return rows.length > 0
      ? rows
      : fallbackCategories.filter((category) => options.includeInactive || category.active);
  } catch (error) {
    console.error("[queries] getCategories", error);
    return fallbackCategories.filter((category) => options.includeInactive || category.active);
  }
}

export async function getCategoryCounts(): Promise<Record<string, number>> {
  try {
    await ensureSeeded();
    const rows = await db
      .select({ slug: products.categorySlug, id: products.id })
      .from(products)
      .where(eq(products.active, true));
    return rows.reduce<Record<string, number>>((acc, row) => {
      acc[row.slug] = (acc[row.slug] ?? 0) + 1;
      return acc;
    }, {});
  } catch (error) {
    console.error("[queries] getCategoryCounts", error);
    return seedProducts.reduce<Record<string, number>>((acc, product) => {
      acc[product.categorySlug] = (acc[product.categorySlug] ?? 0) + 1;
      return acc;
    }, {});
  }
}

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  const { q, category, collection, sort, limit, includeInactive } = query;
  try {
    await ensureSeeded();
    const filters: SQL[] = [];
    if (!includeInactive) filters.push(eq(products.active, true));
    if (q && q.trim().length > 0) {
      const needle = `%${q.trim()}%`;
      const search = or(
        ilike(products.name, needle),
        ilike(products.description, needle),
        ilike(products.categorySlug, needle),
        ilike(products.sizeLabel, needle),
      );
      if (search) filters.push(search);
    }
    if (category && category !== "all") filters.push(eq(products.categorySlug, category));
    if (collection === "featured") filters.push(eq(products.featured, true));
    if (collection === "best") filters.push(eq(products.bestSeller, true));
    if (collection === "new") filters.push(eq(products.newArrival, true));
    if (collection === "festive") filters.push(eq(products.festive, true));

    const rows = await db
      .select()
      .from(products)
      .where(filters.length > 0 ? and(...filters) : undefined)
      .orderBy(...orderFor(sort))
      .limit(limit ?? 200);

    if (rows.length > 0) return rows;
  } catch (error) {
    console.error("[queries] getProducts", error);
  }

  let list = fallbackProducts;
  if (q) {
    const needle = q.toLowerCase();
    list = list.filter(
      (product) =>
        product.name.toLowerCase().includes(needle) ||
        product.description.toLowerCase().includes(needle) ||
        product.sizeLabel.toLowerCase().includes(needle),
    );
  }
  if (category && category !== "all") {
    list = list.filter((product) => product.categorySlug === category);
  }
  if (collection === "featured") list = list.filter((product) => product.featured);
  if (collection === "best") list = list.filter((product) => product.bestSeller);
  if (collection === "new") list = list.filter((product) => product.newArrival);
  if (collection === "festive") list = list.filter((product) => product.festive);
  if (sort === "price-asc") {
    list = [...list].sort((a, b) => (a.pricePaise ?? Infinity) - (b.pricePaise ?? Infinity));
  }
  if (sort === "price-desc") {
    list = [...list].sort((a, b) => (b.pricePaise ?? -1) - (a.pricePaise ?? -1));
  }
  if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return limit ? list.slice(0, limit) : list;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    await ensureSeeded();
    const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    return rows[0] ?? fallbackProducts.find((product) => product.slug === slug) ?? null;
  } catch (error) {
    console.error("[queries] getProductBySlug", error);
    return fallbackProducts.find((product) => product.slug === slug) ?? null;
  }
}

export async function getRelatedProducts(product: Product, limit = 4) {
  const sameCategory = await getProducts({ category: product.categorySlug, limit: limit + 1 });
  const filtered = sameCategory.filter((item) => item.slug !== product.slug);
  if (filtered.length >= limit) return filtered.slice(0, limit);
  const others = await getProducts({ limit: 40 });
  const filler = others.filter(
    (item) => item.slug !== product.slug && item.categorySlug !== product.categorySlug,
  );
  return [...filtered, ...filler].slice(0, limit);
}

export async function getCatalogueStats() {
  const [all, cats] = await Promise.all([getProducts(), getCategories()]);
  const priced = all.filter((product) => product.pricePaise !== null);
  return {
    products: all.length,
    categories: cats.length,
    placeholders: all.filter((product) => product.placeholder).length,
    priced: priced.length,
  };
}

/* ---------------------------------- orders --------------------------------- */

export type NewOrder = {
  reference: string;
  customerName: string;
  phone: string;
  address: string;
  notes: string | null;
  paymentMethod: string;
  items: OrderItem[];
  subtotalPaise: number;
  deliveryPaise: number;
  totalPaise: number;
  pricePending: boolean;
};

export async function createOrder(input: NewOrder): Promise<Order> {
  const rows = await db.insert(orders).values(input).returning();
  return rows[0];
}

export async function getOrders(limit = 50): Promise<Order[]> {
  try {
    return await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(limit);
  } catch (error) {
    console.error("[queries] getOrders", error);
    return [];
  }
}

export async function getOrderStats() {
  const all = await getOrders(500);
  const totalValue = all.reduce((sum, order) => sum + order.totalPaise, 0);
  return {
    total: all.length,
    newCount: all.filter((order) => order.status === "new").length,
    codCount: all.filter((order) => order.paymentMethod === "cod").length,
    pendingPrice: all.filter((order) => order.pricePending).length,
    totalValue,
  };
}

export async function updateOrderStatus(id: number, status: string) {
  const rows = await db.update(orders).set({ status }).where(eq(orders.id, id)).returning();
  return rows[0] ?? null;
}

/* --------------------------------- catalogue -------------------------------- */

export type ProductInput = {
  name: string;
  categorySlug: string;
  sizeLabel: string;
  pricePaise: number | null;
  description: string;
  imageUrl: string | null;
  badge: string | null;
  placeholder: boolean;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  festive: boolean;
  active: boolean;
  stock: number;
};

function uniqueSlug(base: string) {
  return `${base}-${Math.random().toString(36).slice(2, 7)}`;
}

export async function createProduct(input: ProductInput) {
  const rows = await db
    .insert(products)
    .values({ ...input, slug: uniqueSlug(input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "product") })
    .returning();
  return rows[0];
}

export async function updateProduct(id: number, input: Partial<ProductInput>) {
  const rows = await db.update(products).set(input).where(eq(products.id, id)).returning();
  return rows[0] ?? null;
}

export async function deleteProduct(id: number) {
  await db.delete(products).where(eq(products.id, id));
}

export async function getProductById(id: number) {
  const rows = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return rows[0] ?? null;
}

export type CategoryInput = {
  name: string;
  tagline: string;
  emoji: string;
  imageUrl: string | null;
  active: boolean;
};

export async function createCategory(input: CategoryInput) {
  const slug =
    input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") ||
    uniqueSlug("category");
  const rows = await db
    .insert(categories)
    .values({ ...input, slug, sortOrder: 100 })
    .onConflictDoNothing()
    .returning();
  return rows[0] ?? null;
}

export async function updateCategory(id: number, input: Partial<CategoryInput>) {
  const rows = await db.update(categories).set(input).where(eq(categories.id, id)).returning();
  return rows[0] ?? null;
}

export async function deleteCategory(id: number) {
  await db.delete(categories).where(eq(categories.id, id));
}

export async function getCategoryById(id: number) {
  const rows = await db.select().from(categories).where(eq(categories.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function saveShopSettings(input: Partial<ShopSettings>) {
  await saveSettings(input);
}

export { defaultSettings };
export type { ShopSettings };
