// Turn a portrait video into the 96 WebP frames the site scrubs through.
//
// Usage:  npm run frames -- path/to/portrait.mp4            (normal video)
//         npm run frames -- path/to/portrait.webm --alpha   (video with a transparent background)
//
// Writes public/video-frames/frame-000.webp .. frame-095.webp (1920x1080)
// and public/video-frames/mobile/ (960x540, used on phones).
// Needs ffmpeg and ffprobe on PATH. Works in PowerShell and Git Bash.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";

const FRAMES = 96;
const FRAME_NAME = /^frame-\d{3}\.webp$/;

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith("--"));
const alpha = args.includes("--alpha");

if (!input || !existsSync(input)) {
  console.error("Usage: npm run frames -- path/to/portrait.mp4 [--alpha]");
  process.exit(1);
}

const duration = Number.parseFloat(
  execFileSync("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1",
    input,
  ]).toString(),
);
if (!(duration > 0)) {
  console.error("Could not read the video duration with ffprobe.");
  process.exit(1);
}
const fps = FRAMES / duration;
console.log(`Clip is ${duration.toFixed(2)} s, sampling at ${fps.toFixed(3)} fps for ${FRAMES} frames.`);

const root = path.resolve("public/video-frames");
const sets = [
  { dir: root, width: 1920, height: 1080, quality: 78 },
  { dir: path.join(root, "mobile"), width: 960, height: 540, quality: 75 },
];

for (const set of sets) {
  mkdirSync(set.dir, { recursive: true });
  for (const f of readdirSync(set.dir)) if (FRAME_NAME.test(f)) rmSync(path.join(set.dir, f));

  execFileSync(
    "ffmpeg",
    [
      "-y", "-v", "error",
      "-i", input,
      "-vf", `fps=${fps},scale=${set.width}:${set.height}:force_original_aspect_ratio=increase,crop=${set.width}:${set.height}`,
      "-frames:v", String(FRAMES),
      "-start_number", "0",
      "-c:v", "libwebp",
      "-quality", String(set.quality),
      ...(alpha ? ["-pix_fmt", "yuva420p"] : []),
      path.join(set.dir, "frame-%03d.webp"),
    ],
    { stdio: "inherit" },
  );

  const files = readdirSync(set.dir).filter((f) => FRAME_NAME.test(f));
  const mb = files.reduce((sum, f) => sum + statSync(path.join(set.dir, f)).size, 0) / 1024 / 1024;
  console.log(`${path.relative(process.cwd(), set.dir)}: ${files.length} frames, ${mb.toFixed(1)} MB`);
  if (files.length !== FRAMES) console.warn(`  Expected ${FRAMES} frames, got ${files.length}.`);
}
