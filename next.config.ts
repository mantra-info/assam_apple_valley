import type { NextConfig } from "next";

// Set when photos and videos are served from Vercel Blob (see app/media.ts).
const mediaBase = process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: mediaBase ? [new URL(`${mediaBase}/figma/**`)] : [],
  },
  // Files in public/ are otherwise re-checked on every visit. Let browsers and
  // the image optimizer reuse them for a week; give a replaced file a new name.
  async headers() {
    return [
      {
        source: "/figma/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
