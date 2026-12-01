import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: deploy the /out folder to any host (Vercel, Netlify, cPanel…)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
