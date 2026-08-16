// Canonical site origin. Set NEXT_PUBLIC_SITE_URL in the environment once the
// real domain is live; the fallback keeps local development working.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
