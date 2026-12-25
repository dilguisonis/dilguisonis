import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `/` changes with the visitor's language (src/proxy.ts), so browsers must not reuse it blindly.
  async headers() {
    return [{ source: "/", headers: [{ key: "Cache-Control", value: "private, no-cache" }] }];
  },
  // /delfi is a separate, private, password-gated project (delfi-challenge); this site only proxies to it.
  async rewrites() {
    return [
      { source: "/delfi", destination: "https://delfi-challenge.vercel.app/" },
      { source: "/delfi/:path*", destination: "https://delfi-challenge.vercel.app/:path*" },
    ];
  },
};

export default nextConfig;
