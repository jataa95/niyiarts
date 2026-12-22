import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images as-is, never through Vercel's image optimiser: compress them before adding them.
    unoptimized: true,
    qualities: [75, 85],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
