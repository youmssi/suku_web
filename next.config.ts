import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

// Authenticated, role-scoped areas must never be indexed. `app/robots.ts`
// disallows crawling these paths; this header is defense in depth in case a
// route is ever reached directly by a crawler that ignores robots.txt.
const noindexRoute = (path: string) => ({
  source: path,
  headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
});

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'grade-management.onrender.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'https',
        hostname: 'b5l0.or.idrivee2-33.com',
      },
    ],
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      noindexRoute("/dashboard/:path*"),
      noindexRoute("/unauthorized"),
    ];
  },
};

export default nextConfig;
