// Compresses the original artwork in media-src/ into web-sized files in public/figma/.
//   PNG/JPEG -> WebP, longest side at most 1920px (Logo2.png is kept as PNG for the favicon)
//   MP4  -> H.264 MP4 with no audio track and faststart, sized for how each clip is shown,
//           plus a smaller <name>-mobile.mp4 that phones load instead (see app/prototype-video.tsx)
// Run: npm run media:optimize   (originals are never modified)
//
// Fonts are done separately: the originals are in media-src/fonts/, and the WOFF2
// files in public/figma/ are Latin-only subsets made with fontTools:
//   pyftsubset media-src/fonts/ubuntu.ttf --flavor=woff2 --layout-features='*' \
//     --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+20B9,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" \
//     --output-file=public/figma/ubuntu.woff2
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
  const output = path.join(OUT, file.replace(/\.(png|jpe?g)$/i, ".webp"));
  await sharp(input)
    .resize(MAX_IMAGE_SIDE, MAX_IMAGE_SIDE, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, alphaQuality: 85, effort: 6 })
    .toFile(output);
  return output;
}

// Portrait clips sit in ~362x560 cards (about half the screen width on phones);
// landscape clips are full-width backgrounds.
const VIDEO_PROFILES = {
  desktop: {
    suffix: "",
    portrait: { width: "720", maxrate: "1200k" },
    landscape: { width: "min(1920\\,iw)", maxrate: "2500k" },
    crf: "28",
  },
  mobile: {
    suffix: "-mobile",
    portrait: { width: "480", maxrate: "600k" },
    landscape: { width: "min(1280\\,iw)", maxrate: "1100k" },
    crf: "30",
  },
};

function optimizeVideo(file, profile) {
  const input = path.join(SRC, "video", file);
  const output = path.join(OUT, "video", file.replace(/\.mp4$/i, `${profile.suffix}.mp4`));
  // Probe orientation from ffmpeg's stderr: "Stream ... 1080x1920".
  const probe = spawnSync(ffmpeg, ["-hide_banner", "-i", input], { encoding: "utf8" });
  const [, w, h] = probe.stderr.match(/Video:.*?(\d{3,5})x(\d{3,5})/) ?? [];
  const portrait = Number(h) > Number(w);
  const { width, maxrate } = portrait ? profile.portrait : profile.landscape;
  const result = spawnSync(
    ffmpeg,
    [
      "-y", "-hide_banner", "-loglevel", "error",
      "-i", input,
      "-an",
      "-vf", `scale=${width}:-2`,
      "-c:v", "libx264", "-preset", "slow", "-crf", profile.crf,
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

async function report(input, output, countInput = true) {
  const [a, b] = await Promise.all([stat(input), stat(output)]);
  if (countInput) before += a.size;
  after += b.size;
  console.log(`${path.basename(output).padEnd(52)} ${kb(a.size).padStart(9)} -> ${kb(b.size).padStart(8)}`);
}

await mkdir(path.join(OUT, "video"), { recursive: true });

for (const file of (await readdir(SRC)).filter((f) => /\.(png|jpe?g)$/i.test(f))) {
  await report(path.join(SRC, file), await optimizeImage(file));
}
for (const file of (await readdir(path.join(SRC, "video"))).filter((f) => /\.mp4$/i.test(f))) {
  const input = path.join(SRC, "video", file);
  await report(input, optimizeVideo(file, VIDEO_PROFILES.desktop));
  await report(input, optimizeVideo(file, VIDEO_PROFILES.mobile), false);
}

console.log(`\nTotal: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
