import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("G:/sf6 solution/node_modules/.pnpm/node_modules/sharp");

const SOURCE_ROOT =
  "//ds920/temp/lee的分享/sf6solution素材/solution/Applications/specialized applications";
const OUTPUT_DIR =
  "G:/sf6 solution/public/pics/solutions/specialized-applications";

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const RASTER_JOBS = [
  {
    src: "specialized applications banner.png",
    out: "specialized-applications-banner.webp",
    maxWidth: 1920,
    quality: 85,
  },
  {
    src: "specialized applications of sf6 gas/seminconductor etching/semiconductor manufacturing image.png",
    out: "semiconductor-etching.webp",
    maxWidth: 1400,
    quality: 84,
  },
  {
    src: "specialized applications of sf6 gas/seminconductor etching/seminconductor etching icon.png",
    out: "semiconductor-etching-icon.webp",
    maxWidth: 192,
    quality: 88,
  },
  {
    src: "specialized applications of sf6 gas/magnesium processing/magnesium processing image.png",
    out: "magnesium-processing.webp",
    maxWidth: 1400,
    quality: 84,
  },
  {
    src: "specialized applications of sf6 gas/magnesium processing/Magnesium processing icon.jpg",
    out: "magnesium-processing-icon.webp",
    maxWidth: 192,
    quality: 88,
  },
  {
    src: "specialized applications of sf6 gas/particle accelerators/particle accelerators image.png",
    out: "particle-accelerators.webp",
    maxWidth: 1400,
    quality: 84,
  },
  {
    src: "specialized applications of sf6 gas/particle accelerators/particle accelerators icon.png",
    out: "particle-accelerators-icon.webp",
    maxWidth: 192,
    quality: 88,
  },
  {
    src: "specialized applications of sf6 gas/Acoustic Glass/Acoustic Glass image.png",
    out: "acoustic-glass.webp",
    maxWidth: 1400,
    quality: 84,
  },
  {
    src: "specialized applications of sf6 gas/Acoustic Glass/acoustic glass icon.png",
    out: "acoustic-glass-icon.webp",
    maxWidth: 192,
    quality: 88,
  },
  {
    src: "specialized applications of sf6 gas/ophthalmology/ophthalmology image.png",
    out: "ophthalmology.webp",
    maxWidth: 1400,
    quality: 84,
  },
  {
    src: "specialized applications of sf6 gas/ophthalmology/ophthalmology icon.png",
    out: "ophthalmology-icon.webp",
    maxWidth: 192,
    quality: 88,
  },
  {
    src: "specialized applications of sf6 gas/lab/Lab research image.jpg",
    out: "lab-research.webp",
    maxWidth: 1400,
    quality: 84,
  },
  {
    src: "specialized applications of sf6 gas/more applications/more applications.png",
    out: "more-applications.webp",
    maxWidth: 1400,
    quality: 86,
  },
];

for (const job of RASTER_JOBS) {
  const inputPath = path.join(SOURCE_ROOT, job.src);
  const outputPath = path.join(OUTPUT_DIR, job.out);
  const info = await sharp(inputPath)
    .rotate()
    .resize({ width: job.maxWidth, withoutEnlargement: true })
    .webp({ quality: job.quality })
    .toFile(outputPath);
  console.log(
    `[OK] ${job.out.padEnd(40)} ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`
  );
}

// Copy SVG icon cleanly
const svgSrc = path.join(
  SOURCE_ROOT,
  "specialized applications of sf6 gas/lab/lab research icon.svg"
);
const svgDst = path.join(OUTPUT_DIR, "lab-research-icon.svg");
fs.copyFileSync(svgSrc, svgDst);
console.log(
  `[OK] ${"lab-research-icon.svg".padEnd(40)} SVG (${fs.statSync(svgDst).size} B)`
);
