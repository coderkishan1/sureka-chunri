import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull().default(""),
  emoji: text("emoji").notNull().default("🪔"),
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  active: boolean("active").notNull().default(true),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  categorySlug: text("category_slug").notNull(),
  sizeLabel: text("size_label").notNull().default(""),
  pricePaise: integer("price_paise"),
  description: text("description").notNull().default(""),
  imageUrl: text("image_url"),
  badge: text("badge"),
  placeholder: boolean("placeholder").notNull().default(false),
  featured: boolean("featured").notNull().default(false),
  bestSeller: boolean("best_seller").notNull().default(false),
  newArrival: boolean("new_arrival").notNull().default(false),
  festive: boolean("festive").notNull().default(false),
  active: boolean("active").notNull().default(true),
  stock: integer("stock").notNull().default(0),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type OrderItem = {
  slug: string;
  name: string;
  categorySlug: string;
  sizeLabel: string;
  qty: number;
  pricePaise: number | null;
};

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  reference: text("reference").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  notes: text("notes"),
  paymentMethod: text("payment_method").notNull().default("upi"),
  items: jsonb("items").$type<OrderItem[]>().notNull().default([]),
  subtotalPaise: integer("subtotal_paise").notNull().default(0),
  deliveryPaise: integer("delivery_paise").notNull().default(0),
  totalPaise: integer("total_paise").notNull().default(0),
  pricePending: boolean("price_pending").notNull().default(false),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull().default(""),
});

export type Category = typeof categories.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
