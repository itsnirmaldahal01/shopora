import { defineAction } from "@agent-native/core/action";
import { and, asc, eq, ilike, or } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";

export default defineAction({
  description:
    "List Shopora products (prices in NPR). Optionally filter by category, search text, or featured.",
  schema: z.object({
    category: z.string().optional().describe("Exact category name"),
    search: z.string().optional().describe("Match name or description"),
    featured: z.coerce.boolean().optional().describe("Only featured products"),
  }),
  http: { method: "GET" },
  run: async ({ category, search, featured }) => {
    const conds = [];
    if (category) conds.push(eq(schema.products.category, category));
    if (featured) conds.push(eq(schema.products.featured, true));
    if (search)
      conds.push(
        or(
          ilike(schema.products.name, `%${search}%`),
          ilike(schema.products.description, `%${search}%`),
        )!,
      );
    return getDb()
      .select()
      .from(schema.products)
      .where(conds.length ? and(...conds) : undefined)
      .orderBy(asc(schema.products.category), asc(schema.products.name));
  },
});
