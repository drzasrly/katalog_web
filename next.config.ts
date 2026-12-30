import type { NextConfig } from "next";

// Keep the running dev server's manifests separate from the static build.
const isDev = process.env.NODE_ENV === "development";
const nextConfig: NextConfig = {
  distDir: isDev ? ".next-dev" : ".next",
  output: isDev ? undefined : "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
