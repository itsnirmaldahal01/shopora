import { defineAction, fail } from "@agent-native/core/action";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description: "Add a product to the cart (increments quantity if present).",
  schema: z.object({
    productId: z.string().describe("Product id"),
    quantity: z.number().int().min(1).max(99).default(1).describe("Qty to add"),
  }),
  run: async ({ productId, quantity }) => {
    const db = getDb();
    const userEmail = shopperEmail();
    const [p] = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.id, productId));
    if (!p) fail("Product not found", { statusCode: 404 });
    const [existing] = await db
      .select()
      .from(schema.cartItems)
      .where(
        and(
          eq(schema.cartItems.userEmail, userEmail),
          eq(schema.cartItems.productId, productId),
        ),
      );
    if (existing) {
      const [row] = await db
        .update(schema.cartItems)
        .set({ quantity: Math.min(99, existing.quantity + quantity) })
        .where(eq(schema.cartItems.id, existing.id))
        .returning();
      return row;
    }
    const [row] = await db
      .insert(schema.cartItems)
      .values({ id: crypto.randomUUID(), userEmail, productId, quantity })
      .returning();
    return row;
  },
});
