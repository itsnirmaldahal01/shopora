import { defineAction } from "@agent-native/core/action";
import { desc, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description: "List the shopper's orders (newest first) with their items.",
  schema: z.object({}),
  http: { method: "GET" },
  run: async () => {
    const db = getDb();
    const orders = await db
      .select()
      .from(schema.orders)
      .where(eq(schema.orders.userEmail, shopperEmail()))
      .orderBy(desc(schema.orders.createdAt))
      .limit(200);
    if (!orders.length) return [];
    // Item lookup is keyed by ids of orders already scoped to this shopper.
    const items = await db
      .select()
      .from(schema.orderItems)
      .where(
        inArray(
          schema.orderItems.orderId,
          orders.map((o) => o.id),
        ),
      );
    return orders.map((o) => ({
      ...o,
      items: items.filter((i) => i.orderId === o.id),
    }));
  },
});
