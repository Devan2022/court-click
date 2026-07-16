import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Mock data uses picsum.photos placeholders — remove once real
    // court images (or a real CDN domain) are wired up.
    remotePatterns: [{ hostname: "picsum.photos" }],
  },
};

export default nextConfig;
