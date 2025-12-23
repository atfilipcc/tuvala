import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      },
    ],
  },
  // Set the correct workspace root to avoid lockfile conflicts
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
