// Uploads the optimized photos and videos in public/figma/ to Vercel Blob,
// keeping their paths (figma/<file>, figma/video/<file>) so URLs are predictable.
// Needs BLOB_READ_WRITE_TOKEN (vercel env pull .env.local, or export it).
// Run: npm run media:upload
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";

try {
  process.loadEnvFile(".env.local");
} catch {}

if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.error("BLOB_READ_WRITE_TOKEN is not set. Run `vercel env pull .env.local` first.");
  process.exit(1);
}

const ROOT = "public";
const files = (await readdir(path.join(ROOT, "figma"), { recursive: true }))
  .filter((f) => /\.(webp|mp4)$/i.test(f))
  .map((f) => path.posix.join("figma", f.split(path.sep).join("/")));

let base;
for (const pathname of files) {
  const blob = await put(pathname, await readFile(path.join(ROOT, pathname)), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60 * 60 * 24 * 365,
    multipart: pathname.endsWith(".mp4"),
  });
  base ??= new URL(blob.url).origin;
  console.log(`uploaded ${blob.url}`);
}

console.log(`\nDone: ${files.length} files.\nSet this in Vercel (and .env.local):\n  NEXT_PUBLIC_MEDIA_BASE_URL=${base}`);
