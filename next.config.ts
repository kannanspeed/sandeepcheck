import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  experimental: {
    // Enable if you want to use Turbopack in production (optional)
    // turbo: {}
  }
};

export default nextConfig;
