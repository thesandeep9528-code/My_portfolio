import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || ".next",
  devIndicators: false,
  agentRules: false,
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
