import { defineAction } from "@agent-native/core/action";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description:
    "Set a cart line's quantity by productId. Quantity 0 removes the line.",
  schema: z.object({
    productId: z.string().describe("Product id"),
    quantity: z.number().int().min(0).max(99).describe("New quantity"),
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
    const [row] = await db
      .update(schema.cartItems)
      .set({ quantity })
      .where(where)
      .returning();
    return row ?? { removed: false, missing: true };
  },
});
