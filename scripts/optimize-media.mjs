// Compresses the original artwork in media-src/ into web-sized files in public/figma/.
//   PNG  -> WebP, longest side at most 1920px (Logo2.png is kept as PNG for the favicon)
//   MP4  -> H.264 MP4 with no audio track and faststart, sized for how each clip is shown
// Run: npm run media:optimize   (originals are never modified)
import { spawnSync } from "node:child_process";
import { mkdir, readdir, stat, copyFile } from "node:fs/promises";
import path from "node:path";
import ffmpeg from "ffmpeg-static";
import sharp from "sharp";

const SRC = "media-src";
const OUT = "public/figma";
const MAX_IMAGE_SIDE = 1920;
const KEEP_AS_PNG = new Set(["Logo2.png"]);

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
let before = 0;
let after = 0;

async function optimizeImage(file) {
  const input = path.join(SRC, file);
  if (KEEP_AS_PNG.has(file)) {
    await copyFile(input, path.join(OUT, file));
    return path.join(OUT, file);
  }
  const output = path.join(OUT, file.replace(/\.png$/i, ".webp"));
  await sharp(input)
    .resize(MAX_IMAGE_SIDE, MAX_IMAGE_SIDE, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, alphaQuality: 85, effort: 6 })
    .toFile(output);
  return output;
}

function optimizeVideo(file) {
  const input = path.join(SRC, "video", file);
  const output = path.join(OUT, "video", file);
  // Probe orientation from ffmpeg's stderr: "Stream ... 1080x1920".
  const probe = spawnSync(ffmpeg, ["-hide_banner", "-i", input], { encoding: "utf8" });
  const [, w, h] = probe.stderr.match(/Video:.*?(\d{3,5})x(\d{3,5})/) ?? [];
  const portrait = Number(h) > Number(w);
  // Portrait clips sit in ~362x560 cards; landscape clips are full-width backgrounds.
  const scale = portrait ? "scale=720:-2" : "scale='min(1920,iw)':-2";
  const maxrate = portrait ? "1200k" : "2500k";
  const result = spawnSync(
    ffmpeg,
    [
      "-y", "-hide_banner", "-loglevel", "error",
      "-i", input,
      "-an",
      "-vf", scale,
      "-c:v", "libx264", "-preset", "slow", "-crf", "28",
      "-maxrate", maxrate, "-bufsize", "4M",
      "-pix_fmt", "yuv420p", "-profile:v", "high",
      "-movflags", "+faststart",
      output,
    ],
    { stdio: "inherit" },
  );
  if (result.status !== 0) throw new Error(`ffmpeg failed on ${file}`);
  return output;
}

async function report(input, output) {
  const [a, b] = await Promise.all([stat(input), stat(output)]);
  before += a.size;
  after += b.size;
  console.log(`${path.basename(output).padEnd(52)} ${kb(a.size).padStart(9)} -> ${kb(b.size).padStart(8)}`);
}

await mkdir(path.join(OUT, "video"), { recursive: true });

for (const file of (await readdir(SRC)).filter((f) => /\.png$/i.test(f))) {
  await report(path.join(SRC, file), await optimizeImage(file));
}
for (const file of (await readdir(path.join(SRC, "video"))).filter((f) => /\.mp4$/i.test(f))) {
  await report(path.join(SRC, "video", file), optimizeVideo(file));
}

console.log(`\nTotal: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
