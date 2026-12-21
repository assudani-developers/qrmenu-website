import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Free Vercel Hobby plan optimization: avoid edge image compute usage quota
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  compress: true,
  poweredByHeader: false,
  // keep /app/ with its slash so the owner app's service worker (scope /app/) controls the page
  skipTrailingSlashRedirect: true,
  // the owner app (Flutter web build in public/app) — works in any browser and installs on iPhone
  async rewrites() {
    return [
      { source: '/app/', destination: '/app/index.html' },
    ];
  },
  async headers() {
    return [
      { source: '/app/push-sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
      { source: '/app/index.html', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
      { source: '/app/main.dart.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
      { source: '/app/canvaskit/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/app/assets/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
      { source: '/app/icons/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
    ];
  },
};

export default nextConfig;
