import type { NextConfig } from "next";

// Set when photos and videos are served from Vercel Blob (see app/media.ts).
const mediaBase = process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: mediaBase ? [new URL(`${mediaBase}/figma/**`)] : [],
  },
};

export default nextConfig;
