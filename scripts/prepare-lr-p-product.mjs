import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("G:/sf6 solution/node_modules/.pnpm/node_modules/sharp");

const SRC_DIR =
  "//ds920/temp/lee的分享/sf6solution素材/Product Single/sf6 recovery/LR-P Portable SF6 Recovery Device";
const SLUG = "lr-p-portable-sf6-recovery-device";
const IMG_OUT_DIR = path.join(
  "G:/sf6 solution/public/pics/products/single",
  SLUG
);
const PDF_OUT_PATH = path.join(
  "G:/sf6 solution/public/downloads/catalogues",
  `${SLUG}.pdf`
);
const DATA_PATH = "G:/sf6 solution/data/product-singles.json";

fs.mkdirSync(IMG_OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(PDF_OUT_PATH), { recursive: true });

const IMAGE_JOBS = [
  {
    src: "LR-P Portable SF6 Recovery Device overview.png",
    file: `${SLUG}-overview.webp`,
    label: "Overview",
  },
  {
    src: "LR-P Portable SF6 Recovery Device front.png",
    file: `${SLUG}-front-view.webp`,
    label: "Front View",
  },
  {
    src: "LR-P Portable SF6 Recovery Device side.png",
    file: `${SLUG}-side-view.webp`,
    label: "Side View",
  },
];

const images = [];
const imageLabels = [];

for (const job of IMAGE_JOBS) {
  const srcPath = path.join(SRC_DIR, job.src);
  const dstPath = path.join(IMG_OUT_DIR, job.file);
  const info = await sharp(srcPath)
    .rotate()
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(dstPath);
  images.push(`/pics/products/single/${SLUG}/${job.file}`);
  imageLabels.push(job.label);
  console.log(
    `[IMG] ${job.file} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`
  );
}

const pdfSrc = path.join(SRC_DIR, "LR-P Portable SF6 Recovery Device front.pdf");
fs.copyFileSync(pdfSrc, PDF_OUT_PATH);
const sha256 = (p) =>
  crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex").slice(0, 12);
const srcHash = sha256(pdfSrc);
const dstHash = sha256(PDF_OUT_PATH);
if (srcHash !== dstHash) throw new Error("PDF copy hash mismatch");
console.log(
  `[PDF] /downloads/catalogues/${SLUG}.pdf (${Math.round(fs.statSync(PDF_OUT_PATH).size / 1024)} KB, sha256=${dstHash})`
);

const entry = {
  slug: SLUG,
  folder: "LR-P Portable SF6 Recovery Device",
  model: "LR-P",
  name: "Portable SF6 Recovery Device",
  category: "SF6 Recovery",
  tag: "Portable Recovery",
  description:
    "A compact, manually controlled unit for recovering SF6 into an external cylinder, evacuating air from electrical equipment, and refilling equipment from a cylinder.",
  images,
  imageLabels,
  cataloguePdf: `/downloads/catalogues/${SLUG}.pdf`,
  keySpecifications: [
    ["Up to 15 kg/h", "SF6 Recovery Rate"],
    ["4 m³/h", "Oil-Free Compressor"],
    ["17 m³/h (≤10 Pa)", "Vacuum Pump Capacity"],
    ["≤1 µm", "Particle Filtration"],
  ],
  specifications: [
    ["0–15 kg/h", "Recovery rate"],
    ["4 m³/h, ≤3 MPa", "Oil-free compressor for SF6 recovery"],
    ["17 m³/h, final vacuum ≤10 Pa", "Vacuum pump for air evacuation"],
    ["≤3 MPa", "Outlet pressure"],
    ["Manual control", "Mode of operation"],
    ["3 phases, 5 cores, AC 380 V ± 10%, 50 Hz", "Power supply"],
    ["1050 × 550 × 630 mm", "Dimension (L × W × H)"],
    ["100 kg", "Weight"],
    ["Digital display vacuum gauge", "Vacuum monitoring"],
    ["Molecular sieve for drying and filtration of SF6 gas (≤1 µm)", "Filtration system"],
    ["10 m DN19 self-sealing recovery hose", "Recovery hose"],
    ["5 m DN13 self-sealing refilling hose", "Refilling hose"],
    ["Emergency stop button, phase-sequence indicator", "Safety & protection"],
    ["Fixed and universal wheels, 10 m power cord", "Mobility & accessories"],
  ],
  applications: [
    "SF6 recovery and refilling for 10–40.5 kV switchgear",
    "Gas compartment evacuation before refilling",
    "Gas recovery from laboratory equipment and rail or metro switchgear",
  ],
  features: [
    "Oil-free, air-cooled recovery compressor",
    "Two-stage vacuum pump with oil backflow protection",
    "Digital vacuum gauge and separate inlet and outlet pressure gauges",
    "Self-sealing quick couplings and an inlet pressure regulator",
    "Filtration for moisture, decomposition products and particles",
  ],
  overview: [
    "The LR-P is designed for maintenance on low-pressure SF6 equipment. Its oil-free compressor transfers gas from the switchgear compartment into an external cylinder. The operator follows the transfer on the inlet and outlet pressure gauges. A pressure switch and a check valve are fitted at the compressor outlet.",
    "Before refilling, a separate two-stage pump evacuates air from the compartment. The digital vacuum gauge shows the pressure as it falls, and an anti-backflow valve helps keep pump oil out of the equipment. The LR-P can then refill the compartment from an external cylinder.",
    "The unit has manual controls and a wheeled base. The product sheet lists an emergency stop, a phase-sequence indicator and a 10 m power cord. It also lists exhaust treatment at the vacuum-pump outlet.",
  ],
  faq: [
    [
      "Q1. Where does the recovered SF6 go?",
      "The unit transfers it into an external gas cylinder. The same unit can also transfer SF6 from a cylinder back into electrical equipment for refilling.",
    ],
    [
      "Q2. How does the operator monitor recovery and evacuation?",
      "The inlet and outlet gauges display pressure during recovery. The digital vacuum gauge tracks pressure as the vacuum pump evacuates air from the equipment.",
    ],
    [
      "Q3. Can the filtration specification determine whether recovered gas is suitable for reuse?",
      "The filtration specification describes what the unit removes. A gas quality assessment is needed to determine whether a recovered batch is suitable for reuse.",
    ],
  ],
};

const products = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const existingIdx = products.findIndex((p) => p.slug === SLUG);
if (existingIdx >= 0) {
  products[existingIdx] = entry;
} else {
  products.push(entry);
}
fs.writeFileSync(DATA_PATH, JSON.stringify(products, null, 2) + "\n", "utf8");
console.log(`[JSON] Saved LR-P! Total products: ${products.length}`);
