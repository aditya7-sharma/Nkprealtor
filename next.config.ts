import type { NextConfig } from "next";

const nextConfig: any = {
  reactStrictMode: true,
  experimental: {
    allowedDevOrigins: ["*.loca.lt", "localhost:3000"],
  },
};

export default nextConfig as NextConfig;
