import { defineAction, fail } from "@agent-native/core/action";
import { and, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description:
    "Place a demo order from the cart (no real payment; cash on delivery or demo payment). Clears the cart.",
  schema: z.object({
    customerName: z.string().trim().min(1).max(120).describe("Recipient name"),
    phone: z
      .string()
      .trim()
      .min(5)
      .max(20)
      .regex(/^[0-9+\-()\s]+$/, "Invalid phone number")
      .describe("Phone number"),
    address: z
      .string()
      .trim()
      .min(1)
      .max(300)
      .describe("Street/ward address"),
    city: z.string().trim().min(1).max(100).describe("City, e.g. Kathmandu"),
    paymentMethod: z
      .enum(["cash_on_delivery", "demo_card", "demo_esewa", "demo_khalti"])
      .default("cash_on_delivery")
      .describe("Demo payment method; nothing is charged"),
  }),
  run: async (input) => {
    const userEmail = shopperEmail();
    const orderId = `SH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

    // One transaction: claim the cart, reserve stock, write the order. Any
    // failure (e.g. insufficient stock) rolls everything back.
    return getDb().transaction(async (tx) => {
      // Deleting the cart lines up front claims them atomically, so two
      // concurrent submissions cannot both turn the same cart into an order.
      const claimed = await tx
        .delete(schema.cartItems)
        .where(eq(schema.cartItems.userEmail, userEmail))
        .returning({
          productId: schema.cartItems.productId,
          quantity: schema.cartItems.quantity,
        });
      if (!claimed.length) fail("Cart is empty", { statusCode: 400 });

      const productRows = await tx
        .select()
        .from(schema.products)
        .where(
          inArray(
            schema.products.id,
            claimed.map((c) => c.productId),
          ),
        );
      const byId = new Map(productRows.map((p) => [p.id, p]));

      const lines = claimed
        .map((c) => {
          const p = byId.get(c.productId);
          if (!p)
            fail("A product in your cart is no longer available", {
              statusCode: 409,
            });
          return {
            productId: c.productId,
            quantity: c.quantity,
            name: p.name,
            imageUrl: p.imageUrl,
            priceNpr: p.priceNpr,
          };
        })
        .sort((a, b) => a.productId.localeCompare(b.productId));

      // Conditional decrement: only succeeds while enough stock remains.
      for (const l of lines) {
        const updated = await tx
          .update(schema.products)
          .set({ stock: sql`${schema.products.stock} - ${l.quantity}` })
          .where(
            and(
              eq(schema.products.id, l.productId),
              sql`${schema.products.stock} >= ${l.quantity}`,
            ),
          )
          .returning({ id: schema.products.id });
        if (!updated.length)
          fail(`Not enough stock for ${l.name}`, { statusCode: 409 });
      }

      const totalNpr = lines.reduce((s, l) => s + l.priceNpr * l.quantity, 0);
      const [order] = await tx
        .insert(schema.orders)
        .values({
          id: orderId,
          userEmail,
          totalNpr,
          customerName: input.customerName,
          phone: input.phone,
          address: input.address,
          city: input.city,
          paymentMethod: input.paymentMethod,
        })
        .returning();
      await tx.insert(schema.orderItems).values(
        lines.map((l) => ({
          id: crypto.randomUUID(),
          orderId,
          productId: l.productId,
          name: l.name,
          imageUrl: l.imageUrl,
          unitPriceNpr: l.priceNpr,
          quantity: l.quantity,
        })),
      );
      return { ...order, items: lines };
    });
  },
});
