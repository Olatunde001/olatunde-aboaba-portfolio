import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This portfolio is a content-only site with no server-side routes or APIs.
  // Export static HTML so Vercel can serve it directly from its CDN.
  output: "export",
  images: { unoptimized: true }
};

export default nextConfig;
