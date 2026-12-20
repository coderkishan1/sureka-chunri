import { db } from "@/db";
import { categories, products, settings } from "@/db/schema";
import { seedCategories, seedProducts } from "@/db/seed-data";
import { defaultSettings } from "@/lib/settings";

let seedPromise: Promise<void> | null = null;

async function runSeed() {
  const existing = await db.select({ id: products.id }).from(products).limit(1);
  if (existing.length === 0) {
    await db.insert(categories).values(seedCategories).onConflictDoNothing();
    await db.insert(products).values(seedProducts).onConflictDoNothing();
  }

  const existingSettings = await db.select({ key: settings.key }).from(settings);
  const known = new Set(existingSettings.map((row) => row.key));
  const missing = Object.entries(defaultSettings).filter(([key]) => !known.has(key));
  if (missing.length > 0) {
    await db
      .insert(settings)
      .values(missing.map(([key, value]) => ({ key, value: String(value) })))
      .onConflictDoNothing();
  }
}

/**
 * Makes sure the demo catalogue and default shop settings exist. Memoised per
 * server process and idempotent, so it is safe to call on every request.
 */
export async function ensureSeeded() {
  if (!seedPromise) {
    seedPromise = runSeed().catch((error) => {
      seedPromise = null;
      console.error("[seed] failed", error);
    });
  }
  return seedPromise;
}
