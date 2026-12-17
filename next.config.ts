import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Static export for cPanel/Apache hosting: `npm run build` writes ./out.
  output: "export",
  // /about/ -> about/index.html, so Apache serves routes without rewrite rules.
  trailingSlash: true,
  // The image optimizer needs a Node server, which static hosting doesn't have.
  images: { unoptimized: true },
};

export default nextConfig;
