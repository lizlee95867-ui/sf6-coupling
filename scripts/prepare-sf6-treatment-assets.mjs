import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("G:/sf6 solution/node_modules/.pnpm/node_modules/sharp");

const SOURCE_ROOT =
  "//ds920/temp/lee的分享/sf6solution素材/Product Single/sf6 treatment/sf6 reuse & regeneration";
const OUTPUT_DIR = "G:/sf6 solution/public/pics/sf6-treatment";

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const JOBS = [
  {
    src: "banner.png",
    out: "sf6-treatment-banner.webp",
    maxWidth: 1920,
    quality: 86,
  },
  // Schematic diagram components (9 images)
  {
    src: "sf6 reuse & regeneration/gas insualted switchgear.png",
    out: "component-gas-insulated-switchgear.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration/sf6 deeply purification equipment.png",
    out: "component-sf6-deeply-purification-equipment.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration/oil-free compressor.png",
    out: "component-oil-free-compressor.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration/vacuum pump.png",
    out: "component-vacuum-pump.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration/filter.png",
    out: "component-filter.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration/vacuum compressor.png",
    out: "component-vacuum-compressor.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration/refrigeator unit.png",
    out: "component-refrigerator-unit.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration/booster.png",
    out: "component-booster.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration/sf6 cylinder storage.png",
    out: "component-sf6-cylinder-storage.webp",
    maxWidth: 1200,
    quality: 86,
  },
  // 4 Equipment cards
  {
    src: "sf6 reuse & regeneration Equipment/LT300J SF6 Recovery and Rectification System/LT300J SF6 Recovery and Rectification System.png",
    out: "equipment-lt300j.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration Equipment/LT101J Centralized SF6 Recovery and Treatment System/LT101J Centralized SF6 Recovery and Treatment System.png",
    out: "equipment-lt101j.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration Equipment/LT1000 UHV GIS SF6 Gas Handling System/LT1000 UHV GIS SF6 Gas Handling System .png",
    out: "equipment-lt1000.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "sf6 reuse & regeneration Equipment/LT1001 Mobile Integrated Mobile SF6 Service Workstation/LT1001 Mobile Integrated Mobile SF6 Service Workstation image.png",
    out: "equipment-lt1001.webp",
    maxWidth: 1000,
    quality: 88,
  },
];

async function run() {
  for (const job of JOBS) {
    const srcPath = path.join(SOURCE_ROOT, job.src);
    const outPath = path.join(OUTPUT_DIR, job.out);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing source file: ${srcPath}`);
    }
    const inputMeta = await sharp(srcPath).metadata();
    const pipeline = sharp(srcPath).rotate();
    if (inputMeta.width && inputMeta.width > job.maxWidth) {
      pipeline.resize({ width: job.maxWidth, withoutEnlargement: true });
    }
    const info = await pipeline.webp({ quality: job.quality, effort: 5 }).toFile(outPath);
    console.log(
      `${job.out} | src=${inputMeta.width}x${inputMeta.height} -> out=${info.width}x${info.height} | ${Math.round(info.size / 1024)}KB`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
