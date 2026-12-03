import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.13"],
  images: {
    qualities: [75, 82],
  },
};

export default nextConfig;