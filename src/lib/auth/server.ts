import { createNeonAuth } from "@neon/auth/next/server";

// Fallbacks let CI / first builds pass before env vars are set.
// Real values must be set in .env.local and Vercel for login to work.
export const auth = createNeonAuth({
  baseUrl:
    process.env.NEON_AUTH_BASE_URL ??
    "https://ep-crimson-leaf-bs0ea7ci.neonauth.c-7.ap-southeast-1.aws.neon.tech/neondb/auth",
  cookies: {
    secret:
      process.env.NEON_AUTH_COOKIE_SECRET ??
      "build-only-placeholder-secret-change-me-32chars",
  },
});
