import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/database", "@workspace/ui"],
};

export default nextConfig;
