import { createAuthPlugin } from "@agent-native/core/server";

// Email/password auth with optional Google OAuth (enabled automatically when
// GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set). Facebook is enabled
// when its client credentials are configured in the deployment environment.
const facebookClientId = process.env.FACEBOOK_CLIENT_ID; // guard:allow-env-credential — shared Facebook OAuth app configuration.
const facebookClientSecret = process.env.FACEBOOK_CLIENT_SECRET; // guard:allow-env-credential — shared Facebook OAuth app configuration.
const facebookCredentials =
  facebookClientId && facebookClientSecret
    ? { clientId: facebookClientId, clientSecret: facebookClientSecret }
    : undefined;

export default createAuthPlugin({
  rootAuth: false,
  workspaceAppPublicPaths: ["/", "/shop", "/wishlist", "/cart", "/checkout", "/signin", "/join", "/forgot-password", "/account", "/about", "/contact", "/product"],
  betterAuth: {
    socialProviders: facebookCredentials
      ? { facebook: facebookCredentials }
      : {},
  },
});
