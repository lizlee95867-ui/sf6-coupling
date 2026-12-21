import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("G:/sf6 solution/node_modules/.pnpm/node_modules/sharp");

const SOURCE_ROOT =
  "//ds920/temp/lee的分享/sf6solution素材/Product Single/sf6 recovery/sf6 recovery & purification";
const OUTPUT_DIR = "G:/sf6 solution/public/pics/sf6-recovery";

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const JOBS = [
  {
    src: "banner.png",
    out: "sf6-recovery-banner.webp",
    maxWidth: 1920,
    quality: 86,
  },
  // SF6 recovery & purification architecture / component visuals
  {
    src: "SF6 recovery & purification/gas insualted switchgear.png",
    out: "component-gas-insulated-switchgear-v2.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 recovery & purification/sf6 recovery unit.png",
    out: "component-sf6-recovery-unit-v2.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 recovery & purification/oil-free compressor.png",
    out: "component-oil-free-compressor.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 recovery & purification/vacuum pump.png",
    out: "component-vacuum-pump.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 recovery & purification/filter.png",
    out: "component-filter.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 recovery & purification/sf6 cylinder storage.png",
    out: "component-sf6-cylinder-storage-v2.webp",
    maxWidth: 1200,
    quality: 86,
  },
  // 6 SF6 Recovery Service Equipment product images
  {
    src: "SF6 Recovery Service Equipment/LR-A modular sf6 gas service cart/LR-A modular sf6 gas service cart.png",
    out: "equipment-lr-a.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 Recovery Service Equipment/LR-M Mini SF6 gas recovery device/LR-M Mini SF6 gas recovery device.png",
    out: "equipment-lr-m.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 Recovery Service Equipment/LR-P Portable SF6 recovery device/LR-P Portable SF6 recovery device.png",
    out: "equipment-lr-p.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 Recovery Service Equipment/LR051 Compact SF6 service unit/LR051 Compact SF6 service unit.png",
    out: "equipment-lr051.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 Recovery Service Equipment/LR151 MVHV SF6 Gas Handling unit/LR151 MVHV SF6 Gas Handling unit.png",
    out: "equipment-lr151.webp",
    maxWidth: 1000,
    quality: 88,
  },
  {
    src: "SF6 Recovery Service Equipment/LR391 High Capacity SF6 Gas Handling unit/LR391 High Capacity SF6 Gas Handling unit.png",
    out: "equipment-lr391.webp",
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
