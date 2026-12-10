import { defineAction, fail } from "@agent-native/core/action";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "Get one product by id.",
  schema: z.object({ id: z.string().min(1).max(100).describe("Product id") }),
  http: { method: "GET" },
  readOnly: true,
  requiresAuth: false,
  run: async ({ id }) => {
    const [row] = await getDb()
      .select()
      .from(schema.products)
      .where(eq(schema.products.id, id));
    if (!row) fail("Product not found", { statusCode: 404 });
    return row;
  },
});
