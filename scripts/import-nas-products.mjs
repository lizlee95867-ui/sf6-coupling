import fs from "node:fs";
import path from "node:path";

const NAS_ROOT = "\\\\ds920\\temp\\lee的分享\\sf6\\products";
const PROJECT_ROOT = process.cwd();
const PUBLIC_PRODUCTS_DIR = path.join(PROJECT_ROOT, "public", "products");
const OUTPUT_JSON = path.join(PROJECT_ROOT, "data", "catalog-products.json");

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function cleanText(text) {
  return text
    .replace(/\uFEFF/g, "")
    .replace(/shut o[Œœ]/gi, "shut off")
    .replace(/fl ow/gi, "flow")
    .replace(/SF[–—-]6/g, "SF6")
    .replace(/SF6–/g, "SF6 ")
    .replace(/applicatons/gi, "applications")
    .replace(/“/g, '"')
    .replace(/”/g, '"')
    .trim();
}

function parseProductTxt(rawText, folderName) {
  const text = cleanText(rawText);
  const lines = text.split(/\r?\n/);

  let name = "";
  let title = "";
  let modelNo = "";
  let material = "";
  const descriptionLines = [];
  const highlights = [];
  const specs = [];

  let section = "header";

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (/^Product Name\s*[:：]/i.test(line)) {
      name = line.replace(/^Product Name\s*[:：]\s*/i, "").trim();
      continue;
    }
    if (/^Title\s*[:：]/i.test(line)) {
      title = line.replace(/^Title\s*[:：]\s*/i, "").trim();
      continue;
    }
    if (/^Model No\.?\s*[:：]/i.test(line)) {
      modelNo = line.replace(/^Model No\.?\s*[:：]\s*/i, "").trim();
      continue;
    }
    if (/^Material\s*[:：]/i.test(line) && section === "header") {
      material = line.replace(/^Material\s*[:：]\s*/i, "").trim();
      continue;
    }

    if (/^Description\s*[:：]?$/i.test(line)) {
      section = "description";
      continue;
    }
    if (/^(Standard version|Advantages\s*&\s*functions)\s*[:：]?$/i.test(line)) {
      section = "highlights";
      continue;
    }
    if (/^Technical data\s*[:：]?$/i.test(line)) {
      section = "specs";
      continue;
    }

    if (section === "description") {
      descriptionLines.push(line);
    } else if (section === "highlights") {
      highlights.push(line);
    } else if (section === "specs") {
      let key = "";
      let val = "";
      if (line.includes("\t")) {
        const parts = line.split(/\t+/).map((s) => s.trim()).filter(Boolean);
        key = parts[0] || "";
        val = parts.slice(1).join(" ");
      } else if (/[:：]/.test(line)) {
        const idx = line.search(/[:：]/);
        key = line.slice(0, idx).trim();
        val = line.slice(idx + 1).trim();
      } else if (/\s{2,}/.test(line)) {
        const parts = line.split(/\s{2,}/).map((s) => s.trim()).filter(Boolean);
        key = parts[0] || "";
        val = parts.slice(1).join(" ");
      }
      if (key && val) {
        specs.push({ label: key, value: val });
      }
    }
  }

  if (!modelNo) {
    modelNo = folderName.replace(/\s+-\d+$/, "").trim();
  }
  if (!name) {
    name = modelNo;
  }
  if (!material) {
    const matSpec = specs.find((s) => /material description/i.test(s.label));
    if (matSpec) material = matSpec.value;
  }

  return {
    name,
    title: title || "SF6 Gas-Tight Component",
    modelNo,
    material: material || "Industrial Grade",
    description: descriptionLines.join(" "),
    highlights,
    specs,
  };
}

function mapDnSize(topFolder) {
  const norm = topFolder.trim().toLowerCase();
  if (norm === "dn 6") return "DN6";
  if (norm === "dn 8") return "DN8";
  if (norm === "dn 20") return "DN20";
  if (norm === "dn 40") return "DN40";
  if (norm === "dn 820") return "DN8 / DN20";
  if (norm === "dn 2040") return "DN20 / DN40";
  return "General";
}

function mapCategory(subFolder, name, modelNo) {
  const sf = (subFolder || "").toLowerCase();
  const combined = `${name} ${modelNo}`.toLowerCase();
  if (sf.includes("coupling")) return "self-sealing-couplings";
  if (sf.includes("transition") || sf.includes("adapter")) return "switchgear-adapters";
  if (sf.includes("bottle")) return "cylinder-adapters";
  if (sf.includes("ball valve")) return "ball-valves";
  if (sf.includes("soldering")) return "soldering-unions";
  if (sf.includes("accessories")) {
    if (combined.includes("kit") || combined.includes("case") || modelNo.startsWith("AK") || modelNo === "ASHK") {
      return "adapter-kits";
    }
    return "accessories";
  }
  if (combined.includes("transition") || combined.includes("adapter")) return "switchgear-adapters";
  return "self-sealing-couplings";
}

function inferOemBrands(name, description, modelNo, category) {
  const text = `${name} ${description} ${modelNo}`.toLowerCase();
  const brands = new Set(["DILO Compatible"]);
  if (text.includes("abb") || text.includes("hitachi")) brands.add("ABB / Hitachi Energy");
  if (text.includes("siemens")) brands.add("Siemens");
  if (text.includes("ge ") || text.includes("alstom") || text.includes("areva") || text.includes("malmquist")) {
    brands.add("GE / Alstom / Areva");
  }
  if (text.includes("schneider") || text.includes("merlin")) brands.add("Schneider Electric");
  if (text.includes("westinghouse") || text.includes("mitsubishi") || text.includes("toshiba")) {
    brands.add("Mitsubishi / Toshiba");
  }
  if (category === "switchgear-adapters" && brands.size === 1) {
    brands.add("ABB / Hitachi Energy");
    brands.add("Siemens");
  }
  return Array.from(brands);
}

function extractPressure(specs) {
  const found = specs.find((s) => /nominal pressure/i.test(s.label));
  if (!found) return "PN64";
  const m = found.value.match(/(\d+)/);
  return m ? `PN${m[1]}` : found.value;
}

function extractThread(specs, name) {
  const d4 = specs.find((s) => /^d4$/i.test(s.label) || /thread|connection/i.test(s.label));
  if (d4) return d4.value;
  const cga = name.match(/CGA\s*\d+/i);
  if (cga) return cga[0].toUpperCase();
  const metric = name.match(/M\d+[x×]\d+(?:[.,]\d+)?/i);
  if (metric) return metric[0];
  const gThread = name.match(/G\s*\d(?:\/\d)?(?:\s*A)?/i);
  if (gThread) return gThread[0];
  return "";
}

function walkProductFolders(dir, results = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = entries.filter((e) => e.isFile());
  const subdirs = entries.filter((e) => e.isDirectory());

  if (files.length > 0 && subdirs.length === 0) {
    results.push(dir);
    return results;
  }
  for (const sub of subdirs) {
    walkProductFolders(path.join(dir, sub.name), results);
  }
  return results;
}

function main() {
  if (!fs.existsSync(NAS_ROOT)) {
    console.error("NAS path not accessible:", NAS_ROOT);
    process.exit(1);
  }

  fs.mkdirSync(PUBLIC_PRODUCTS_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(OUTPUT_JSON), { recursive: true });

  const productDirs = walkProductFolders(NAS_ROOT);
  const usedSlugs = new Set();
  const products = [];

  for (const dir of productDirs) {
    const relPath = path.relative(NAS_ROOT, dir);
    const parts = relPath.split(path.sep);
    const topFolder = parts[0] || "General";
    const subFolder = parts.length >= 3 ? parts[1] : "";
    const folderName = parts[parts.length - 1];

    const files = fs.readdirSync(dir);
    const txtFile = files.find((f) => f.toLowerCase().endsWith(".txt"));
    const rawTxt = txtFile ? fs.readFileSync(path.join(dir, txtFile), "utf8") : "";
    const parsed = parseProductTxt(rawTxt, folderName);

    let slug = slugify(parsed.modelNo || folderName);
    if (usedSlugs.has(slug)) {
      slug = slugify(`${parsed.modelNo}-${topFolder}`);
    }
    usedSlugs.add(slug);

    const destDir = path.join(PUBLIC_PRODUCTS_DIR, slug);
    fs.mkdirSync(destDir, { recursive: true });

    const imageFiles = files.filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

    let primaryImage = "";
    let dimensionImage = "";
    const galleryImages = [];

    const sortedImages = [...imageFiles].sort((a, b) => {
      const score = (fn) => {
        const l = fn.toLowerCase();
        if (l.includes("_product")) return 0;
        if (l.includes("overall")) return 1;
        if (l.includes("front")) return 2;
        if (l.includes("side")) return 3;
        if (l.includes("right")) return 4;
        if (l.includes("close")) return 5;
        if (l.includes("application")) return 6;
        if (l.includes("dimension") || l.includes("engineering")) return 10;
        return 7;
      };
      return score(a) - score(b);
    });

    let imgIdx = 1;
    for (const imgFile of sortedImages) {
      const ext = path.extname(imgFile).toLowerCase();
      const lower = imgFile.toLowerCase();
      const isDim = lower.includes("dimension") || lower.includes("engineering");

      let destName;
      if (isDim && !dimensionImage) {
        destName = `dimensions${ext}`;
      } else if (!isDim && !primaryImage) {
        destName = `product${ext}`;
      } else {
        destName = `view-${imgIdx++}${ext}`;
      }

      fs.copyFileSync(path.join(dir, imgFile), path.join(destDir, destName));
      const webPath = `/products/${slug}/${destName}`;

      if (isDim && !dimensionImage) {
        dimensionImage = webPath;
      } else if (!isDim && !primaryImage) {
        primaryImage = webPath;
        galleryImages.push(webPath);
      } else {
        galleryImages.push(webPath);
      }
    }

    if (!primaryImage && dimensionImage) {
      primaryImage = dimensionImage;
    }

    const dnSize = mapDnSize(topFolder);
    const category = mapCategory(subFolder, parsed.name, parsed.modelNo);
    const oemBrands = inferOemBrands(parsed.name, parsed.description, parsed.modelNo, category);
    const pressure = extractPressure(parsed.specs);
    const thread = extractThread(parsed.specs, parsed.name);

    products.push({
      slug,
      modelNo: parsed.modelNo,
      name: parsed.name,
      title: parsed.title,
      category,
      dnSize,
      material: parsed.material,
      pressure,
      thread,
      oemBrands,
      description: parsed.description,
      highlights: parsed.highlights,
      specs: parsed.specs,
      primaryImage,
      dimensionImage,
      galleryImages,
      hasCad: Boolean(dimensionImage),
    });
  }

  fs.writeFileSync(OUTPUT_JSON, JSON.stringify(products, null, 2), "utf8");

  const byCat = {};
  for (const p of products) {
    byCat[p.category] = (byCat[p.category] || 0) + 1;
  }
  console.log(`Imported ${products.length} products successfully.`);
  console.log("Categories:", byCat);
}

main();
