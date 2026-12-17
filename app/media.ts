// Photos (.webp) and videos (.mp4) are served from Vercel Blob when
// NEXT_PUBLIC_MEDIA_BASE_URL is set (see scripts/upload-media.mjs), otherwise
// from public/figma. SVGs, fonts and the favicon always stay in public/.
const blobBase = process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.replace(/\/+$/, "");

export const media = (file: string) =>
  blobBase && /\.(webp|mp4)$/i.test(file)
    ? `${blobBase}/figma/${file}`
    : `/figma/${file}`;
