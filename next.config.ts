import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const apiBase = process.env.TRACK_SELECTION_API_URL?.replace(/\/+$/, "");
    return [
      {
        source: "/__/auth/:path*",
        destination: "https://ccs-auth-7a6a6.firebaseapp.com/__/auth/:path*",
      },
      ...(apiBase ? [{
        source: "/api/track-selection/:path*",
        destination: `${apiBase}/:path*`,
      }] : []),
    ];
  },
};

export default nextConfig;
