// Server-only: the public URL of the site, used for metadata (canonical, Open Graph),
// sitemap.xml and robots.txt. Order:
//   1. NEXT_PUBLIC_SITE_URL, if set (e.g. a custom domain later)
//   2. the main production address, for production builds on Vercel
//   3. the deployment's own URL, for Vercel preview builds
//   4. localhost, for local development
const PRODUCTION_URL = "https://aman-yadav-dev.vercel.app";

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_ENV === "production") return PRODUCTION_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl().replace(/\/$/, "");
