import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("G:/sf6 solution/node_modules/.pnpm/node_modules/sharp");

const SOURCE_ROOT =
  "//ds920/temp/lee的分享/sf6solution素材/solution/Applications/Hydropower Plant SF6 Solution";
const OUTPUT_DIR =
  "G:/sf6 solution/public/pics/solutions/hydropower-substations";

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const JOBS = [
  {
    src: "Hydropower substations solution banner.png",
    out: "hydropower-substations-solution-banner.webp",
    maxWidth: 1920,
    quality: 85,
  },
  {
    src: "Hydropower substations solution challenges.png",
    out: "hydropower-substations-solution-challenges.webp",
    maxWidth: 1600,
    quality: 86,
  },
  {
    src: "integrated hydropower substation solution.png",
    out: "integrated-hydropower-substation-solution.webp",
    maxWidth: 1600,
    quality: 86,
  },
  ...Array.from({ length: 8 }, (_, idx) => ({
    src: `Hydropower substations solution apply/Hydropower substations solution apply${idx + 1}.webp`,
    out: `hydropower-substations-solution-apply-${idx + 1}.webp`,
    maxWidth: 1200,
    quality: 84,
  })),
];

for (const job of JOBS) {
  const inputPath = path.join(SOURCE_ROOT, job.src);
  const outputPath = path.join(OUTPUT_DIR, job.out);
  const info = await sharp(inputPath)
    .rotate()
    .resize({ width: job.maxWidth, withoutEnlargement: true })
    .webp({ quality: job.quality })
    .toFile(outputPath);
  console.log(
    `[OK] ${job.out.padEnd(52)} ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`
  );
}
