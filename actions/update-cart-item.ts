import { defineAction, fail } from "@agent-native/core/action";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { MAX_LINE_QUANTITY, shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description:
    "Set a cart line's quantity by productId. Quantity 0 removes the line.",
  schema: z.object({
    productId: z.string().min(1).max(100).describe("Product id"),
    quantity: z
      .number()
      .int()
      .min(0)
      .max(MAX_LINE_QUANTITY)
      .describe("New quantity"),
  }),
  run: async ({ productId, quantity }) => {
    const db = getDb();
    const where = and(
      eq(schema.cartItems.userEmail, shopperEmail()),
      eq(schema.cartItems.productId, productId),
    );
    if (quantity === 0) {
      await db.delete(schema.cartItems).where(where);
      return { removed: true };
    }
    const [p] = await db
      .select({ stock: schema.products.stock })
      .from(schema.products)
      .where(eq(schema.products.id, productId));
    if (!p) fail("Product not found", { statusCode: 404 });
    if (quantity > p.stock)
      fail(`Only ${p.stock} in stock`, { statusCode: 409 });
    const [row] = await db
      .update(schema.cartItems)
      .set({ quantity })
      .where(where)
      .returning();
    return row ?? { removed: false, missing: true };
  },
});
