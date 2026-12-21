import fs from "node:fs";
import path from "node:path";

const SOURCE_DIR = "C:/Users/admin/Desktop/sf6solution/catalogue/单页PDF/revise";
const PROJECT_ROOT = "G:/sf6 solution";
const TARGET_DIR = path.join(PROJECT_ROOT, "public/downloads/catalogues");
const DATA_PATH = path.join(PROJECT_ROOT, "data/product-singles.json");

const MODEL_TO_SOURCE_PDF = {
  LA912: "LA912 High-accuracy SF6 Gas Analyzer.pdf",
  LA913: "LA913 SF6 Gas Analyzer with Pump-back System.pdf",
  LA915: "LA915 Smart SF6 Gas Analyzer.pdf",
  "LK JFP": "LK JFP SF6 Filling and Pressure Control Set.pdf",
  LL31: "LL31 Refrigerant Leak Detector.pdf",
  LL32: "LL32 SF6 Infrared Leak Detector.pdf",
  LL33: "LL33 Infrared Refrigerant Leak Detector.pdf",
  LL34: "LL34 Fixed SF6 Room Monitor.pdf",
  LR051: "LR051 Compact SF6 Service Unit.pdf",
  LR151: "LR151 MVHV SF6 Gas Handling Unit.pdf",
  LR391: "LR391 High Capacity SF6 Gas Handling Unit.pdf",
  LT101J: "LT101J Centralized SF6 Recovery and Treatment System.pdf",
  LT300J: "LT300J SF6 Recovery and Rectification System.pdf",
  LT1000: "LT1000 UHV GIS SF6 Gas Handling System.pdf",
  LT1001: "LT1001 Integrated Mobile SF6 Service Workstation.pdf",
};

fs.mkdirSync(TARGET_DIR, { recursive: true });

const products = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
let matchedCount = 0;

for (const product of products) {
  const sourceFileName = MODEL_TO_SOURCE_PDF[product.model];
  if (!sourceFileName) {
    throw new Error(`Missing source PDF mapping for model: ${product.model}`);
  }
  const sourcePath = path.join(SOURCE_DIR, sourceFileName);
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Source PDF not found: ${sourcePath}`);
  }

  const targetFileName = `${product.slug}.pdf`;
  const targetPath = path.join(TARGET_DIR, targetFileName);
  fs.copyFileSync(sourcePath, targetPath);

  const srcSize = fs.statSync(sourcePath).size;
  const dstSize = fs.statSync(targetPath).size;
  if (srcSize !== dstSize || dstSize === 0) {
    throw new Error(`Copy verification failed for ${targetFileName}`);
  }

  product.cataloguePdf = `/downloads/catalogues/${targetFileName}`;
  matchedCount++;
  console.log(
    `[OK] ${product.model.padEnd(7)} -> ${product.cataloguePdf} (${Math.round(dstSize / 1024)} KB)`
  );
}

fs.writeFileSync(DATA_PATH, JSON.stringify(products, null, 2) + "\n", "utf8");
console.log(`\nUpdated ${matchedCount}/${products.length} products in data/product-singles.json`);
