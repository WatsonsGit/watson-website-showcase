import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/ai",
        destination: "/edenville",
        permanent: true,
      },
      {
        source: "/ai/:path*",
        destination: "/edenville/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
