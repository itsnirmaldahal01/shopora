import { fail } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server/request-context";

export function shopperEmail(): string {
  const email = getRequestUserEmail();
  if (!email) fail("Sign in to access your shopping data.", { statusCode: 401 });
  return email;
}
