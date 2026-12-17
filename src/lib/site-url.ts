// Server-only: the public URL of the site, used for metadata, sitemap and robots.
// On Vercel, VERCEL_PROJECT_PRODUCTION_URL is set automatically at build time.
// Set NEXT_PUBLIC_SITE_URL to override it (for example with a custom domain).
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");
