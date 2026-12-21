import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("G:/sf6 solution/node_modules/.pnpm/node_modules/sharp");

const SOURCE_ROOT =
  "//ds920/temp/lee的分享/sf6solution素材/Product Single/new";
const PROJECT_ROOT = "G:/sf6 solution";
const SINGLE_IMG_ROOT = path.join(PROJECT_ROOT, "public/pics/products/single");
const CATALOGUE_DIR = path.join(PROJECT_ROOT, "public/downloads/catalogues");
const DATA_PATH = path.join(PROJECT_ROOT, "data/product-singles.json");

const NEW_PRODUCTS = [
  {
    slug: "lr-a-modular-sf6-gas-service-cart",
    folder: "LR-A Modular SF6 Gas Service Cart",
    model: "LR-A",
    name: "Modular SF6 Gas Service Cart",
    category: "SF6 Recovery",
    tag: "Modular Gas Handling · SF6 Gas Recovery",
    description:
      "Modular SF6 service cart combining oil-free gas recovery, negative-pressure recovery, evacuation and refilling for switchgear maintenance.",
    pdfSource:
      "LR-A Modular SF6 Gas Service Cart/LR-A modular sf6 gas service cart.pdf",
    imageJobs: [
      {
        src: "LR-A Modular SF6 Gas Service Cart/LR-A modular sf6 gas service cart.png",
        file: "lr-a-modular-sf6-gas-service-cart-front-three-quarter-view.webp",
        label: "Front Three-Quarter View",
      },
      {
        src: "LR-A Modular SF6 Gas Service Cart/LR-A modular sf6 gas service cart side.png",
        file: "lr-a-modular-sf6-gas-service-cart-side-view.webp",
        label: "Side View",
      },
      {
        src: "LR-A Modular SF6 Gas Service Cart/LR-A modular sf6 gas service cart side olique overview.png",
        file: "lr-a-modular-sf6-gas-service-cart-side-oblique-overview.webp",
        label: "Side Oblique Overview",
      },
      {
        src: "LR-A Modular SF6 Gas Service Cart/LR-A modular sf6 gas service cart back oblique overview.png",
        file: "lr-a-modular-sf6-gas-service-cart-back-oblique-overview.webp",
        label: "Back Oblique Overview",
      },
    ],
    keySpecifications: [
      ["4 m³/h", "Recovery Rate (Oil-Free)"],
      ["50 bar", "Final Compression Pressure"],
      ["7.2 m³/h (≤1 mbar)", "Negative-Pressure Recovery"],
      ["17 m³/h (≤1 mbar)", "Evacuation Capacity"],
    ],
    specifications: [
      ["Recovery rate: 4 m³/h, final pressure: 50 bar", "Oil-free compressor"],
      ["Pumping speed: 7.2 m³/h, final vacuum ≤ 1 mbar", "Vacuum compressor"],
      ["Pumping speed: 17 m³/h, final vacuum ≤ 1 mbar", "Vacuum pump"],
      ["1P", "Refrigeration unit"],
      ["Removes moisture, decomposition products and dust", "Filter"],
      [
        "DN20 hose, 10 m, both ends with DN20 self-sealing connector; DN13 hose, 5 m, one end with ball valve and cylinder valve, the other end with DN20 self-sealing coupling",
        "Recovery hose",
      ],
      [
        "Three-phase five-core, AC 380 V, 50/60 Hz; AC 220 V, 60 Hz; custom configurations available on request",
        "Power supply",
      ],
      ["1230 × 630 × 970 mm", "Combined dimension"],
      ["630 × 500 × 532 mm", "Individual module dimension"],
      ["275 kg", "Weight"],
    ],
    applications: [
      "SF6 recovery and refilling for 10–40.5 kV switchgear",
      "Recovery of residual SF6 from laboratory equipment",
      "SF6 recovery from switchgear used in high-speed rail and subway systems",
    ],
    features: [
      "Modular design for independent or combined operation",
      "Oil-free compressor for SF6 gas recovery",
      "Vacuum compressor for negative-pressure recovery",
      "Separate vacuum pump for equipment evacuation",
      "Filter for moisture, decomposition products and dust",
      "Optional cooling methods for different ambient temperatures",
    ],
    overview: [
      "Modular gas handling",
      "The LR-A consists of functional modules that can operate independently or in combination, depending on the gas-handling task.",
      "The unit supports SF6 recovery and refilling for switchgear and pressure vessels.",
      "Recovery and evacuation",
      "An oil-free compressor provides a recovery rate of 4 m³/h and a final pressure of 50 bar. A vacuum compressor with a pumping speed of 7.2 m³/h supports negative-pressure recovery, with a specified final vacuum of ≤1 mbar. A separate 17 m³/h vacuum pump, also rated for a final vacuum of ≤1 mbar, is provided for evacuation.",
      "Field configuration",
      "Cooling options are available for different ambient temperatures.",
    ],
    faq: [
      [
        "What is the LR-A Modular SF6 Gas Service Cart used for?",
        "The LR-A supports SF6 recovery, evacuation and refilling during switchgear maintenance. Typical applications include 10–40.5 kV switchgear, laboratory equipment and switchgear used in high-speed rail and subway systems.",
      ],
      [
        "Can the LR-A modules operate independently?",
        "Yes. The LR-A has a modular design that allows its functional modules to operate independently or in combination, depending on the gas-handling task.",
      ],
      [
        "What is the difference between SF6 recovery and evacuation on the LR-A?",
        "SF6 recovery transfers gas from the equipment through an oil-free compressor. A separate vacuum compressor supports negative-pressure gas recovery. The dedicated vacuum pump evacuates the equipment before refilling. The recovery compressor operates at 4 m³/h, while the vacuum compressor and evacuation pump have pumping speeds of 7.2 m³/h and 17 m³/h, respectively.",
      ],
      [
        "Does the LR-A include gas filtration?",
        "Yes. The LR-A includes a filter designed to remove moisture, decomposition products and dust during gas handling.",
      ],
      [
        "Can the LR-A be configured for different operating conditions?",
        "The LR-A offers optional cooling methods for different ambient temperatures. Its listed power-supply configurations include AC 380 V at 50/60 Hz and AC 220 V at 60 Hz. Custom configurations are available on request.",
      ],
    ],
  },
  {
    slug: "lr-m-mini-sf6-gas-recovery-device",
    folder: "LR-M Mini SF6 Gas Recovery Device",
    model: "LR-M",
    name: "Mini SF6 Gas Recovery Device",
    category: "SF6 Recovery",
    tag: "Compact Recovery",
    description:
      "A compact SF6 recovery unit for gas-insulated equipment maintenance, featuring self-sealing connections and flexible external cylinder placement.",
    pdfSource:
      "LR-M Mini SF6 Gas Recovery Device/LR-M Mini SF6 gas recovery device.pdf",
    imageJobs: [
      {
        src: "LR-M Mini SF6 Gas Recovery Device/LR-M Mini SF6 gas recovery device.png",
        file: "lr-m-mini-sf6-gas-recovery-device-front-three-quarter-view.webp",
        label: "Front Three-Quarter View",
      },
      {
        src: "LR-M Mini SF6 Gas Recovery Device/LR-M Mini SF6 gas recovery device overview.png",
        file: "lr-m-mini-sf6-gas-recovery-device-overview.webp",
        label: "Overview",
      },
      {
        src: "LR-M Mini SF6 Gas Recovery Device/LR-M Mini SF6 gas recovery device left side.png",
        file: "lr-m-mini-sf6-gas-recovery-device-left-side-view.webp",
        label: "Left Side View",
      },
      {
        src: "LR-M Mini SF6 Gas Recovery Device/LR-M Mini SF6 gas recovery device right side.png",
        file: "lr-m-mini-sf6-gas-recovery-device-right-side-view.webp",
        label: "Right Side View",
      },
    ],
    keySpecifications: [
      ["Up to 4 m³/h", "Recovery Rate"],
      ["≤1%", "Annual Leakage Rate"],
      ["2 × 5 m DN20", "Self-Sealing Hoses"],
      ["380 V / 220 V", "50 Hz Power Supply"],
    ],
    specifications: [
      ["4 m³/h (Max)", "Recovery rate"],
      ["≤ 1%", "Leakage rate per year"],
      ["5 m wire-braided hose, both ends with DN20 self-sealing connector", "Hose 1"],
      [
        "5 m wire-braided hose, one end with DN20 self-sealing connector, the other end with ball valve and cylinder valve (W 21.8 × 1/14, CGA 590, G5/8 or BS8)",
        "Hose 2",
      ],
      ["-10°C to +40°C", "Operating temperature"],
      ["≤ 85% (non-condensation)", "Relative humidity"],
      ["380 V / 220 V, 50 Hz (customizable on request)", "Power Supply"],
      ["3 kW (Max)", "Power"],
      ["1100 × 850 × 800 mm", "Dimension (L × W × H)"],
      ["120 kg", "Weight"],
    ],
    applications: [
      "SF6 recovery from gas-insulated switchgear, transformers and busbar equipment during maintenance",
      "SF6 recovery using an external storage cylinder when the cylinder cannot be positioned close to the equipment",
    ],
    features: [
      "Frequency converter for 380 V or 220 V external power supplies",
      "Self-sealing connectors for simple, reliable connections",
      "Inlet and outlet pressure gauges",
      "Pressure switches and a one-way valve at the compressor outlet",
      "Built-in pressure reducer in the gas inlet line",
    ],
    overview: [
      "Compact Gas Recovery",
      "The LR-M is a compact unit for recovering SF6 from gas-insulated electrical equipment, including switchgear, transformers and busbar equipment. Its compact size makes it suitable for maintenance work where larger recovery equipment is difficult to accommodate.",
      "An external storage cylinder can be connected for gas recovery when the cylinder is located away from the equipment.",
      "Connections and Pressure Monitoring",
      "Self-sealing connectors are provided for connection to the gas-handling lines. Pressure gauges at the inlet and outlet allow operators to monitor pressure during recovery.",
      "A frequency converter allows operation with either a 380 V or 220 V external power supply. Pressure switches and a one-way valve are installed at the compressor outlet. A built-in pressure reducer controls pressure in the gas inlet line.",
    ],
    faq: [
      [
        "What equipment can the LR-M recover SF6 from?",
        "The LR-M is designed for SF6 recovery during maintenance of gas-insulated switchgear, transformers and busbar equipment. Its compact construction makes it suitable for locations where larger recovery units are difficult to accommodate.",
      ],
      [
        "What is the maximum SF6 recovery rate of the LR-M?",
        "The LR-M has a maximum recovery rate of 4 m³/h. Actual recovery time depends on the gas quantity, connecting hoses and operating conditions.",
      ],
      [
        "Can the LR-M recover SF6 into an external storage cylinder?",
        "Yes. The LR-M supports recovery into an external storage cylinder, including situations where the cylinder cannot be positioned close to the equipment. Its hose connections include DN20 self-sealing couplings and cylinder valve options.",
      ],
      [
        "How does the LR-M monitor and control pressure during recovery?",
        "Pressure gauges at the inlet and outlet allow operators to monitor operating pressure. The device also includes pressure switches, a one-way valve at the compressor outlet and a built-in pressure reducer in the gas inlet line.",
      ],
      [
        "What power supply does the LR-M require?",
        "The LR-M supports 380 V or 220 V, 50 Hz power supplies through a frequency converter. The listed maximum power is 3 kW. Custom power configurations are available according to customer requirements.",
      ],
    ],
  },
  {
    slug: "lf-s-plus-sf6-evacuation-and-filling-device",
    folder: "LF-S+ SF6 Evacuation and Filling Device",
    model: "LF-S+",
    name: "SF6 Evacuation and Filling Device",
    category: "SF6 Filling",
    tag: "Evacuation · Filling",
    description:
      "A mobile SF6 evacuation and filling unit with integrated vacuum control and cylinder heating for on-site switchgear maintenance.",
    pdfSource:
      "LF-S+ SF6 Evacuation and Filling Device/LF-S+ SF6 evacuation and filling device.pdf",
    imageJobs: [
      {
        src: "LF-S+ SF6 Evacuation and Filling Device/LF-S+ SF6 evacuation and filling device.png",
        file: "lf-s-plus-sf6-evacuation-and-filling-device-front-three-quarter-view.webp",
        label: "Front Three-Quarter View",
      },
      {
        src: "LF-S+ SF6 Evacuation and Filling Device/LF-S+ SF6 evacuation and filling device front view.png",
        file: "lf-s-plus-sf6-evacuation-and-filling-device-front-view.webp",
        label: "Front View",
      },
      {
        src: "LF-S+ SF6 Evacuation and Filling Device/LF-S+ SF6 evacuation and filling device left.png",
        file: "lf-s-plus-sf6-evacuation-and-filling-device-left-side-view.webp",
        label: "Left Side View",
      },
      {
        src: "LF-S+ SF6 Evacuation and Filling Device/LF-S+ SF6 evacuation and filling device back.png",
        file: "lf-s-plus-sf6-evacuation-and-filling-device-back-view.webp",
        label: "Back View",
      },
      {
        src: "LF-S+ SF6 Evacuation and Filling Device/LF-S+ SF6 evacuation and filling device back oblique.png",
        file: "lf-s-plus-sf6-evacuation-and-filling-device-back-oblique-view.webp",
        label: "Back Oblique View",
      },
    ],
    keySpecifications: [
      ["16 / 19 m³/h", "Vacuum Pump (50 / 60 Hz)"],
      ["<1 mbar", "Final Vacuum"],
      ["0–10 bar", "Filling Pressure Range"],
      ["220–240 V AC", "50/60 Hz Single-Phase"],
    ],
    specifications: [
      ["16 m³/h at 50 Hz, 19 m³/h at 60 Hz, final vacuum < 1 mbar", "Vacuum pump"],
      ["0–1200 mbar", "Vacuum gauge"],
      ["0–10 bar", "Pressure reducer"],
      ["W 21.8 × 1/14", "SF6 bottle stainless steel wire braided connection"],
      ["5 m stainless steel wire braided with DN20 and DN8 couplings", "Filling hose"],
      ["DN20", "Couplings"],
      ["220–240 V / 50–60 Hz, single phase", "Power supply"],
      ["750 × 600 × 1460 mm", "Dimension (L × W × H)"],
      ["150 kg", "Weight"],
    ],
    applications: [
      "Weighing, heating and evacuating SF6 storage cylinders",
      "Evacuating, filling and topping up SF6-insulated electrical equipment during on-site maintenance",
    ],
    features: [
      "Integrated vacuum pump with a final vacuum below 1 mbar",
      "Digital vacuum display",
      "Automatic vacuum stop",
      "Anti-return valve to prevent oil backflow",
      "Mobile cylinder-cart design for field use",
      "Removable heating tank, replaceable with a heating belt",
    ],
    overview: [
      "Cylinder handling and preparation",
      "The LF-S+ is a mobile unit for weighing, heating and evacuating SF6 storage cylinders. It can also evacuate SF6-insulated electrical equipment and fill the equipment with SF6 during on-site maintenance.",
      "Vacuum Pump and Control",
      "The integrated vacuum pump has a final vacuum below 1 mbar. A digital display indicates the vacuum level, and the unit includes an automatic vacuum-stop function.",
      "An anti-return valve prevents oil backflow in the vacuum pump.",
      "Mobile Design",
      "The LF-S+ has a mobile cylinder-cart design suited to field maintenance.",
      "The heating tank is removable and can be replaced with a heating belt.",
    ],
    faq: [
      [
        "What is the LF-S+ used for?",
        "The LF-S+ is designed for evacuating, filling and topping up SF6-insulated electrical equipment during on-site maintenance. It also supports weighing, heating and evacuating SF6 storage cylinders.",
      ],
      [
        "What vacuum performance does the LF-S+ provide?",
        "The integrated vacuum pump provides a pumping speed of 16 m³/h at 50 Hz or 19 m³/h at 60 Hz, with a specified final vacuum below 1 mbar. A digital vacuum display allows operators to monitor the vacuum level.",
      ],
      [
        "How does the LF-S+ control evacuation and filling?",
        "The unit includes a digital vacuum display, an automatic vacuum-stop function and an anti-return valve to help prevent oil backflow. A pressure reducer provides an adjustable filling pressure range of 0–10 bar.",
      ],
      [
        "Can the LF-S+ heat SF6 cylinders?",
        "Yes. The unit includes a removable heating tank that can be replaced with a heating belt, depending on the required configuration.",
      ],
      [
        "What gas connections are provided with the LF-S+?",
        'The LF-S+ includes a 5 m stainless-steel braided filling hose with DN20 and DN8 couplings. The listed cylinder connection is W21.8 × 1/14".',
      ],
    ],
  },
  {
    slug: "lf-jfc-sf6-gas-filling-and-weighing-cart",
    folder: "LF-JFC SF6 Gas Filling and Weighing Cart",
    model: "LF-JFC",
    name: "SF6 Gas Filling and Weighing Cart",
    category: "SF6 Filling",
    tag: "Gas Filling · Weighing",
    description:
      "A mobile SF6 filling cart with integrated cylinder weighing and adjustable pressure control for monitored gas transfer to electrical equipment.",
    pdfSource:
      "LF-JFC sf6 gas filling and weighting cart/LF-JFC sf6 gas filling and weighting cart.pdf",
    imageJobs: [
      {
        src: "LF-JFC sf6 gas filling and weighting cart/LF-JFC sf6 gas filling and weighting cart.png",
        file: "lf-jfc-sf6-gas-filling-and-weighing-cart-front-three-quarter-view.webp",
        label: "Front Three-Quarter View",
      },
      {
        src: "LF-JFC sf6 gas filling and weighting cart/LF-JFC sf6 gas filling and weighting cart front view.png",
        file: "lf-jfc-sf6-gas-filling-and-weighing-cart-front-view.webp",
        label: "Front View",
      },
      {
        src: "LF-JFC sf6 gas filling and weighting cart/LF-JFC sf6 gas filling and weighting cart oblique view.png",
        file: "lf-jfc-sf6-gas-filling-and-weighing-cart-oblique-view.webp",
        label: "Oblique View",
      },
      {
        src: "LF-JFC sf6 gas filling and weighting cart/LF-JFC sf6 gas filling and weighting cart side oblique view.png",
        file: "lf-jfc-sf6-gas-filling-and-weighing-cart-side-oblique-view.webp",
        label: "Side Oblique View",
      },
    ],
    keySpecifications: [
      ["0–200 kg", "Real-Time Weighing Capacity"],
      ["Up to 48 h", "Battery-Powered Weighing"],
      ["DN13, 3 m", "Filling Hose"],
      ["4 Options", "CGA 590 · W21.8 · G5/8 · BS8"],
    ],
    specifications: [
      ["0–200 kg", "Weighing scale"],
      ["Battery-powered; up to 48 hours of continuous operation", "Weighing function"],
      ["For adjusting filling pressure", "Pressure regulating valve"],
      ["CGA 590, W21.8 × 1/14, G5/8, BS8", "Cylinder couplings"],
      ["DN13, 3 m", "Filling hose"],
      ["10 m (for heating and charging the battery)", "Power cable"],
      ["Heating: 220 V AC, 50 Hz", "Power supply"],
      ["620 × 580 × 1360 mm", "Dimension (L × W × H)"],
      ["60 kg", "Weight"],
      ["English-language manual", "Manual"],
      ["Optional", "Heating belt"],
      ["Gas cylinder not included", "Notes"],
    ],
    applications: [
      "Filling gas compartments with SF6 from storage cylinders while monitoring cylinder weight in real time",
    ],
    features: [
      "Built-in weighing system with real-time cylinder weight display",
      "Two pressure gauges for cylinder pressure and the set filling pressure",
      "Pressure regulating valve for SF6 filling",
      "Optional heating belt for cylinder heating",
      "Mobile cylinder-cart design",
      "Cylinder coupling options: CGA 590, W21.8 × 1/14, G5/8 and BS8",
    ],
    overview: [
      "Filling with real-time weighing",
      "The LF-JFC transfers SF6 from a gas cylinder to a gas compartment while monitoring cylinder weight in real time.",
      "The built-in weighing system has a range of 0–200 kg and displays changes in cylinder weight during filling.",
      "Pressure control",
      "One pressure gauge indicates cylinder pressure, while the other indicates the set filling pressure.",
      "A pressure regulating valve is used to adjust the pressure during filling. The unit is supplied with a 3 m DN13 filling hose.",
      "Cylinder handling",
      "The LF-JFC has a mobile cylinder-cart design for on-site SF6 filling. An optional heating belt is available for cylinder heating and requires a 220 V AC, 50 Hz power supply.",
      "The weighing system is battery-powered and supports up to 48 hours of continuous operation. Battery charging requires a 220 V power supply.",
    ],
    faq: [
      [
        "Can the LF-JFC monitor how much SF6 is transferred during filling?",
        "Yes. The built-in weighing system displays cylinder weight in real time. Operators can compare the weight before and after filling to determine the amount of SF6 transferred.",
      ],
      [
        "How does the LF-JFC control filling pressure?",
        "The cart includes a pressure regulating valve and two pressure gauges. One gauge indicates cylinder pressure, while the other displays the set filling pressure.",
      ],
      [
        "Does the weighing system require a continuous external power supply?",
        "No. The weighing system is battery-powered and supports up to 48 hours of continuous operation. A 220 V power supply is required for charging.",
      ],
      [
        "Can the LF-JFC heat an SF6 cylinder during filling?",
        "Yes. An optional heating belt is available for cylinder heating and requires a 220 V AC, 50 Hz power supply. The heating belt is not part of the standard configuration.",
      ],
      [
        "Is the gas cylinder included with the LF-JFC?",
        "No. The gas cylinder is not included. The cart supports cylinder coupling options including CGA 590, W21.8 × 1/14, G5/8 and BS8.",
      ],
    ],
  },
];

fs.mkdirSync(CATALOGUE_DIR, { recursive: true });
const existing = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));

for (const item of NEW_PRODUCTS) {
  const imgOutDir = path.join(SINGLE_IMG_ROOT, item.slug);
  fs.mkdirSync(imgOutDir, { recursive: true });

  const images = [];
  const imageLabels = [];
  for (const job of item.imageJobs) {
    const srcPath = path.join(SOURCE_ROOT, job.src);
    const dstPath = path.join(imgOutDir, job.file);
    const info = await sharp(srcPath)
      .rotate()
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 86 })
      .toFile(dstPath);
    images.push(`/pics/products/single/${item.slug}/${job.file}`);
    imageLabels.push(job.label);
    console.log(
      `[IMG] ${item.model.padEnd(6)} ${job.file} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`
    );
  }

  const pdfSrcPath = path.join(SOURCE_ROOT, item.pdfSource);
  const pdfDstFile = `${item.slug}.pdf`;
  const pdfDstPath = path.join(CATALOGUE_DIR, pdfDstFile);
  fs.copyFileSync(pdfSrcPath, pdfDstPath);
  const pdfSize = fs.statSync(pdfDstPath).size;
  console.log(
    `[PDF] ${item.model.padEnd(6)} /downloads/catalogues/${pdfDstFile} (${Math.round(pdfSize / 1024)} KB)`
  );

  const entry = {
    slug: item.slug,
    folder: item.folder,
    model: item.model,
    name: item.name,
    category: item.category,
    tag: item.tag,
    description: item.description,
    images,
    imageLabels,
    cataloguePdf: `/downloads/catalogues/${pdfDstFile}`,
    keySpecifications: item.keySpecifications,
    specifications: item.specifications,
    applications: item.applications,
    features: item.features,
    overview: item.overview,
    faq: item.faq,
  };

  const idx = existing.findIndex((p) => p.slug === item.slug);
  if (idx >= 0) {
    existing[idx] = entry;
  } else {
    existing.push(entry);
  }
}

fs.writeFileSync(DATA_PATH, JSON.stringify(existing, null, 2) + "\n", "utf8");
console.log(`\nDone! Total products in data/product-singles.json: ${existing.length}`);
