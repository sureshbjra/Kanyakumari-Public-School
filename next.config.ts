import type { NextConfig } from "next";

// For GitHub Pages the site lives under /Kanyakumari-Public-School.
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH; leave it empty for a custom domain or local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
