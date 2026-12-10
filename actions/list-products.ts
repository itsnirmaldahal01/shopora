import { defineAction } from "@agent-native/core/action";
import { and, asc, eq, ilike, or } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { escapeLike } from "../server/lib/shopora.js";

export default defineAction({
  description:
    "List Shopora products (prices in NPR). Optionally filter by category, search text, or featured.",
  schema: z.object({
    category: z.string().max(100).optional().describe("Exact category name"),
    search: z
      .string()
      .max(100)
      .optional()
      .describe("Match name or description"),
    // Accept the string forms too: query-string callers send "true"/"false".
    featured: z
      .union([z.boolean(), z.enum(["true", "false"])])
      .optional()
      .describe("Only featured products"),
  }),
  http: { method: "GET" },
  readOnly: true,
  requiresAuth: false,
  run: async ({ category, search, featured }) => {
    const conds = [];
    if (category) conds.push(eq(schema.products.category, category));
    if (featured === true || featured === "true")
      conds.push(eq(schema.products.featured, true));
    const term = search?.trim();
    if (term) {
      const pattern = `%${escapeLike(term)}%`;
      conds.push(
        or(
          ilike(schema.products.name, pattern),
          ilike(schema.products.description, pattern),
        )!,
      );
    }
    return getDb()
      .select()
      .from(schema.products)
      .where(conds.length ? and(...conds) : undefined)
      .orderBy(asc(schema.products.category), asc(schema.products.name))
      .limit(500);
  },
});
