import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gcdammam.com",
      },
      {
        protocol: "https",
        hostname: "saudi-royal.com", // Just in case, saw a link there
      },
    ],
  },
};

export default nextConfig;
