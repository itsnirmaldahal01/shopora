import { defineAction, fail } from "@agent-native/core/action";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description:
    "Add or remove a product from the wishlist. Returns { wishlisted }.",
  schema: z.object({
    productId: z.string().min(1).max(100).describe("Product id"),
  }),
  run: async ({ productId }) => {
    const db = getDb();
    const userEmail = shopperEmail();
    const where = and(
      eq(schema.wishlistItems.userEmail, userEmail),
      eq(schema.wishlistItems.productId, productId),
    );
    const [existing] = await db
      .select()
      .from(schema.wishlistItems)
      .where(where);
    if (existing) {
      await db.delete(schema.wishlistItems).where(where);
      return { productId, wishlisted: false };
    }
    const [p] = await db
      .select({ id: schema.products.id })
      .from(schema.products)
      .where(eq(schema.products.id, productId));
    if (!p) fail("Product not found", { statusCode: 404 });
    // The unique (user_email, product_id) index makes concurrent toggles safe.
    await db
      .insert(schema.wishlistItems)
      .values({ id: crypto.randomUUID(), userEmail, productId })
      .onConflictDoNothing();
    return { productId, wishlisted: true };
  },
});
