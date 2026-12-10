import { defineAction } from "@agent-native/core/action";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description: "Remove a product from the cart.",
  schema: z.object({
    productId: z.string().min(1).max(100).describe("Product id"),
  }),
  run: async ({ productId }) => {
    await getDb()
      .delete(schema.cartItems)
      .where(
        and(
          eq(schema.cartItems.userEmail, shopperEmail()),
          eq(schema.cartItems.productId, productId),
        ),
      );
    return { removed: true };
  },
});
