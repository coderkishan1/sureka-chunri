import { z } from "zod";

export const orderItemSchema = z.object({
  slug: z.string().min(1).max(120),
  name: z.string().min(1).max(160),
  categorySlug: z.string().min(1).max(80),
  sizeLabel: z.string().max(80).default(""),
  qty: z.number().int().min(1).max(99),
  pricePaise: z.number().int().min(0).max(10_000_000).nullable(),
});

export const orderSchema = z.object({
  customerName: z.string().trim().min(2, "Please share your name").max(80),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid 10-digit mobile number")
    .max(15)
    .regex(/^[0-9+\-\s()]+$/, "Mobile can only contain digits, spaces, +, - and ( )"),
  address: z
    .string()
    .trim()
    .min(10, "Please share your full Katihar delivery address")
    .max(400),
  paymentMethod: z.enum(["upi", "cod"], { error: "Choose UPI QR or Cash on Delivery" }),
  notes: z.string().trim().max(500).optional(),
  items: z.array(orderItemSchema).min(1, "Your cart is empty").max(40),
  subtotalPaise: z.number().int().min(0).max(100_000_000),
  deliveryPaise: z.number().int().min(0).max(100_000),
  totalPaise: z.number().int().min(0).max(100_000_000),
  pricePending: z.boolean(),
});

export type OrderInput = z.infer<typeof orderSchema>;

export const productInputSchema = z.object({
  name: z.string().trim().min(2, "Product name is required").max(140),
  categorySlug: z.string().trim().min(1, "Choose a category").max(80),
  sizeLabel: z.string().trim().max(80),
  price: z.string().trim().max(20),
  description: z.string().trim().max(1200),
  imageUrl: z.string().trim().max(2_000_000),
  badge: z.string().trim().max(40),
  featured: z.boolean(),
  bestSeller: z.boolean(),
  newArrival: z.boolean(),
  festive: z.boolean(),
  active: z.boolean(),
  stock: z.number().int().min(0).max(100000),
});

export const categoryInputSchema = z.object({
  name: z.string().trim().min(2, "Category name is required").max(80),
  tagline: z.string().trim().max(140),
  emoji: z.string().trim().max(8),
  imageUrl: z.string().trim().max(2_000_000),
  active: z.boolean(),
});
