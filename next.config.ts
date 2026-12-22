import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images as-is, never through Vercel's image optimiser: compress them before adding them.
    unoptimized: true,
    // 75 for thumbnails, 90 for full artwork views.
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
