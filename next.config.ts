import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
