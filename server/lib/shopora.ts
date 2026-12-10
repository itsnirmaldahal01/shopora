import { fail } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server/request-context";

/** Max quantity of one product per cart line. */
export const MAX_LINE_QUANTITY = 99;

/**
 * The signed-in shopper's email. Every per-shopper query must be scoped by
 * this value; it comes from the request context, never from action input.
 */
export function shopperEmail(): string {
  const email = getRequestUserEmail();
  if (!email) fail("Sign in to access your shopping data.", { statusCode: 401 });
  return email;
}

/** Escape LIKE/ILIKE wildcards so user search text is matched literally. */
export function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (c) => `\\${c}`);
}
