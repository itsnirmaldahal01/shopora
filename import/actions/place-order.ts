import { defineAction, fail } from "@agent-native/core/action";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";
import { shopperEmail } from "../server/lib/shopora.js";

export default defineAction({
  description:
    "Place a demo order from the cart (no real payment; cash on delivery or demo payment). Clears the cart.",
  schema: z.object({
    customerName: z.string().min(1).describe("Recipient name"),
    phone: z.string().min(5).describe("Phone number"),
    address: z.string().min(1).describe("Street/ward address"),
    city: z.string().min(1).describe("City, e.g. Kathmandu"),
    paymentMethod: z
      .enum(["cash_on_delivery", "demo_card", "demo_esewa", "demo_khalti"])
      .default("cash_on_delivery")
      .describe("Demo payment method; nothing is charged"),
  }),
  run: async (input) => {
    const db = getDb();
    const userEmail = shopperEmail();
    const lines = await db
      .select({
        productId: schema.cartItems.productId,
        quantity: schema.cartItems.quantity,
        name: schema.products.name,
        imageUrl: schema.products.imageUrl,
        priceNpr: schema.products.priceNpr,
      })
      .from(schema.cartItems)
      .innerJoin(
        schema.products,
        eq(schema.products.id, schema.cartItems.productId),
      )
      .where(eq(schema.cartItems.userEmail, userEmail));
    if (!lines.length) fail("Cart is empty", { statusCode: 400 });
    const orderId = `SH-${Date.now().toString(36).toUpperCase()}`;
    const totalNpr = lines.reduce((s, l) => s + l.priceNpr * l.quantity, 0);
    const [order] = await db
      .insert(schema.orders)
      .values({ id: orderId, userEmail, totalNpr, ...input })
      .returning();
    await db.insert(schema.orderItems).values(
      lines.map((l) => ({
        id: crypto.randomUUID(),
        orderId,
        productId: l.productId,
        name: l.name,
        imageUrl: l.imageUrl,
        unitPriceNpr: l.priceNpr,
        quantity: l.quantity,
      })),
    );
    await db
      .delete(schema.cartItems)
      .where(eq(schema.cartItems.userEmail, userEmail));
    return { ...order, items: lines };
  },
});
