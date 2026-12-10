import { defineAction, fail } from "@agent-native/core/action";
import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { MAX_LINE_QUANTITY, shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description:
    "Add a product to the cart (increments quantity if present, capped at stock).",
  schema: z.object({
    productId: z.string().min(1).max(100).describe("Product id"),
    quantity: z
      .number()
      .int()
      .min(1)
      .max(MAX_LINE_QUANTITY)
      .default(1)
      .describe("Qty to add"),
  }),
  run: async ({ productId, quantity }) => {
    const db = getDb();
    const userEmail = shopperEmail();
    const [p] = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.id, productId));
    if (!p) fail("Product not found", { statusCode: 404 });
    if (p.stock < 1) fail("Product is out of stock", { statusCode: 409 });
    const cap = Math.min(MAX_LINE_QUANTITY, p.stock);
    // Single atomic upsert: safe against concurrent adds of the same product.
    const [row] = await db
      .insert(schema.cartItems)
      .values({
        id: crypto.randomUUID(),
        userEmail,
        productId,
        quantity: Math.min(quantity, cap),
      })
      .onConflictDoUpdate({
        target: [schema.cartItems.userEmail, schema.cartItems.productId],
        set: {
          quantity: sql`least(${cap}, ${schema.cartItems.quantity} + ${quantity})`,
        },
      })
      .returning();
    return row;
  },
});
