import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 for thumbnails, 90 for full artwork views.
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
