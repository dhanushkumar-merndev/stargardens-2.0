import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* standard stable next config */
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
