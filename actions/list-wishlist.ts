import { defineAction } from "@agent-native/core/action";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description: "List the shopper's wishlisted products (full product rows).",
  schema: z.object({}),
  http: { method: "GET" },
  run: async () =>
    getDb()
      .select({
        id: schema.products.id,
        name: schema.products.name,
        description: schema.products.description,
        category: schema.products.category,
        priceNpr: schema.products.priceNpr,
        imageUrl: schema.products.imageUrl,
        stock: schema.products.stock,
        addedAt: schema.wishlistItems.createdAt,
      })
      .from(schema.wishlistItems)
      .innerJoin(
        schema.products,
        eq(schema.products.id, schema.wishlistItems.productId),
      )
      .where(eq(schema.wishlistItems.userEmail, shopperEmail()))
      .orderBy(desc(schema.wishlistItems.createdAt)),
});
