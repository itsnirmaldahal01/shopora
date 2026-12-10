import { defineAction } from "@agent-native/core/action";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description:
    "List the shopper's cart lines joined with product info, plus subtotal in NPR.",
  schema: z.object({}),
  http: { method: "GET" },
  run: async () => {
    const rows = await getDb()
      .select({
        id: schema.cartItems.id,
        productId: schema.cartItems.productId,
        quantity: schema.cartItems.quantity,
        name: schema.products.name,
        imageUrl: schema.products.imageUrl,
        priceNpr: schema.products.priceNpr,
        stock: schema.products.stock,
      })
      .from(schema.cartItems)
      .innerJoin(
        schema.products,
        eq(schema.products.id, schema.cartItems.productId),
      )
      .where(eq(schema.cartItems.userEmail, shopperEmail()))
      .orderBy(desc(schema.cartItems.createdAt));
    const subtotalNpr = rows.reduce((s, r) => s + r.priceNpr * r.quantity, 0);
    return { items: rows, subtotalNpr };
  },
});
