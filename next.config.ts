import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static-first architecture for public catalog (compatible with Cloudflare Pages, Vercel, Netlify).
  // When enabling server-side Admin Dashboard + Supabase Auth later, switch output to undefined (SSR).
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
