// App tables live here, defined with Drizzle's PostgreSQL builders. Local dev
// runs them on PGlite and hosted deploys on Postgres.
//
// After editing this file, run `pnpm db:generate` and restart the dev server
// (see `drizzle/START_HERE.md`).
//
// Shopora storefront. `products` is a public catalog. Every other table is
// per-shopper and is always filtered by `user_email` in the actions.

import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  category: text("category").notNull(),
  priceNpr: integer("price_npr").notNull(),
  imageUrl: text("image_url").notNull().default(""),
  stock: integer("stock").notNull().default(100),
  featured: boolean("featured").notNull().default(false),
  createdAt: text("created_at").notNull().default(sql`now()`),
});

export const cartItems = pgTable(
  "cart_items",
  {
    id: text("id").primaryKey(),
    userEmail: text("user_email").notNull(),
    productId: text("product_id").notNull(),
    quantity: integer("quantity").notNull().default(1),
    createdAt: text("created_at").notNull().default(sql`now()`),
  },
  (t) => [uniqueIndex("cart_user_product_idx").on(t.userEmail, t.productId)],
);

export const wishlistItems = pgTable(
  "wishlist_items",
  {
    id: text("id").primaryKey(),
    userEmail: text("user_email").notNull(),
    productId: text("product_id").notNull(),
    createdAt: text("created_at").notNull().default(sql`now()`),
  },
  (t) => [
    uniqueIndex("wishlist_user_product_idx").on(t.userEmail, t.productId),
  ],
);

export const orders = pgTable(
  "orders",
  {
    id: text("id").primaryKey(),
    userEmail: text("user_email").notNull(),
    status: text("status").notNull().default("placed"),
    totalNpr: integer("total_npr").notNull(),
    customerName: text("customer_name").notNull(),
    phone: text("phone").notNull(),
    address: text("address").notNull(),
    city: text("city").notNull(),
    paymentMethod: text("payment_method").notNull().default("cash_on_delivery"),
    createdAt: text("created_at").notNull().default(sql`now()`),
  },
  (t) => [index("orders_user_idx").on(t.userEmail)],
);

export const orderItems = pgTable(
  "order_items",
  {
    id: text("id").primaryKey(),
    orderId: text("order_id").notNull(),
    productId: text("product_id").notNull(),
    name: text("name").notNull(),
    imageUrl: text("image_url").notNull().default(""),
    unitPriceNpr: integer("unit_price_npr").notNull(),
    quantity: integer("quantity").notNull(),
  },
  (t) => [index("order_items_order_idx").on(t.orderId)],
);
