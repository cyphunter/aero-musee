import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.morbihan-aero-musee.fr",
      },
      {
        protocol: "https",
        hostname: "morbihan-aero-musee.fr",
      },
      {
        protocol: "https",
        hostname: "cdn.e-monsite.com",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
