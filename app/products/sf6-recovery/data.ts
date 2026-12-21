export type RecoveryComponentItem = {
  id: string;
  step: string;
  role: string;
  title: string;
  shortDesc: string;
  detail: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  fit: "contain" | "cover";
};

export type RecoveryEquipmentCard = {
  id: string;
  model: string;
  tag: "Modular" | "Mini" | "Portable" | "Compact" | "Medium" | "Large";
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  href: string;
  cataloguePdf: string;
  highlightCapacity: string;
};

export type SpecificationComparisonModel = {
  id: string;
  model: string;
  category: string;
  rate: string;
  href: string;
  cataloguePdf: string;
};

export type SpecificationComparisonRow = {
  specification: string;
  values: [string, string, string, string, string, string];
};

export type WhyChooseUsItem = {
  number: string;
  title: string;
  description: string;
};

export const recoveryHero = {
  eyebrow: "SF6 Recovery & Purification",
  title: "SF6 Recovery & Purification",
  paragraphs: [
    "SF6 service carts designed for emission-free gas recovery, evacuation, filtration, drying, and refilling. Available in modular, mini, portable, compact, medium, and large configurations, they serve equipment from medium-voltage switchgear and circuit breakers to high-voltage and EHV GIS and other SF6 gas-insulated equipment.",
    "Applied across substations, manufacturing test bays, and specialized applications, each unit is tailored to your project requirements. Furthermore, recovered SF6 gas can be filtered, analyzed, and prepared for SF6 gas reuse where it meets applicable quality standards, reducing gas loss and the need for clean SF6.",
  ],
  image: "/pics/sf6-recovery/sf6-recovery-banner.webp",
  imageAlt: "Engineer operating an SF6 recovery service unit at a high-voltage GIS substation",
  imageWidth: 1358,
  imageHeight: 1159,
};

export const recoveryArchitecture = {
  eyebrow: "Closed-Loop Process",
  title: "SF6 Recovery & Purification",
  subtitle:
    "How our service carts extract, purify, store, and return SF6 gas between gas-insulated equipment and storage cylinders without atmospheric release.",
  source: {
    id: "gis",
    step: "01",
    role: "Gas Compartment",
    title: "Gas-Insulated Switchgear",
    shortDesc: "MV switchgear, circuit breakers, and HV/EHV GIS bays",
    detail:
      "Connects via self-sealing couplings so SF6 gas can be safely extracted to negative pressure before maintenance and refilled to rated operating pressure afterward.",
    image: "/pics/sf6-recovery/component-gas-insulated-switchgear-v2.webp",
    imageWidth: 1000,
    imageHeight: 1000,
    fit: "cover" as const,
  },
  coreUnit: {
    id: "recovery-unit",
    step: "02",
    role: "Central Handling System",
    title: "SF6 Recovery Unit",
    shortDesc: "Integrated control for recovery, evacuation, filtration & refilling",
    detail:
      "Coordinates oil-free compression, deep two-stage evacuation, multi-stage molecular-sieve filtration, and pressure-regulated refilling within one closed-loop service cart.",
    image: "/pics/sf6-recovery/component-sf6-recovery-unit-v2.webp",
    imageWidth: 1000,
    imageHeight: 1000,
    fit: "contain" as const,
  },
  subsystems: [
    {
      id: "oil-free-compressor",
      step: "2A",
      role: "Compression Stage",
      title: "Oil-Free Compressor",
      shortDesc: "Contamination-free gas transfer & liquefaction",
      detail:
        "Compresses recovered SF6 gas without lubricating oil contact, preventing hydrocarbon contamination and enabling high-pressure liquid storage in tanks or cylinders.",
      image: "/pics/sf6-recovery/component-oil-free-compressor.webp",
      imageWidth: 525,
      imageHeight: 756,
      fit: "contain" as const,
    },
    {
      id: "vacuum-pump",
      step: "2B",
      role: "Evacuation Stage",
      title: "Vacuum Pump",
      shortDesc: "Deep air & moisture removal prior to refilling",
      detail:
        "Evacuates GIS compartments, hoses, and internal piping down to deep vacuum levels before refilling, preventing air dilution and preserving dielectric performance.",
      image: "/pics/sf6-recovery/component-vacuum-pump.webp",
      imageWidth: 442,
      imageHeight: 353,
      fit: "contain" as const,
    },
    {
      id: "filter",
      step: "2C",
      role: "Purification Stage",
      title: "Filter",
      shortDesc: "Molecular-sieve drying & decomposition-product removal",
      detail:
        "Multi-stage particulate and molecular-sieve filter assemblies remove moisture, dust, and arc decomposition byproducts so recovered gas is prepared for compliant reuse.",
      image: "/pics/sf6-recovery/component-filter.webp",
      imageWidth: 299,
      imageHeight: 562,
      fit: "contain" as const,
    },
  ] satisfies RecoveryComponentItem[],
  storage: {
    id: "cylinder-storage",
    step: "03",
    role: "Gas Storage",
    title: "SF6 Cylinder Storage",
    shortDesc: "External cylinders or integrated pressure tanks",
    detail:
      "Stores recovered and filtered SF6 safely in liquid or gaseous phase inside certified cylinders or onboard storage vessels, ready for quality analysis and direct refilling.",
    image: "/pics/sf6-recovery/component-sf6-cylinder-storage-v2.webp",
    imageWidth: 1200,
    imageHeight: 1200,
    fit: "cover" as const,
  },
};

export const recoveryEquipmentCards: RecoveryEquipmentCard[] = [
  {
    id: "lr-a",
    model: "LR-A",
    tag: "Modular",
    title: "LR-A Modular SF6 Recovery Unit",
    description:
      "Modular recovery units operating independently or combined for flexible field maintenance.",
    image: "/pics/sf6-recovery/equipment-lr-a.webp",
    imageWidth: 372,
    imageHeight: 184,
    href: "/products/lr-a-modular-sf6-gas-service-cart",
    cataloguePdf: "/downloads/catalogues/lr-a-modular-sf6-gas-service-cart.pdf",
    highlightCapacity: "Recovery rate: 4 m³/h",
  },
  {
    id: "lr-m",
    model: "LR-M",
    tag: "Mini",
    title: "LR-M Mini SF6 Recovery Unit",
    description:
      "Mini recovery device with dual-voltage converter for confined spaces.",
    image: "/pics/sf6-recovery/equipment-lr-m.webp",
    imageWidth: 372,
    imageHeight: 184,
    href: "/products/lr-m-mini-sf6-gas-recovery-device",
    cataloguePdf: "/downloads/catalogues/lr-m-mini-sf6-gas-recovery-device.pdf",
    highlightCapacity: "Recovery rate: 4 m³/h (max)",
  },
  {
    id: "lr-p",
    model: "LR-P",
    tag: "Portable",
    title: "LR-P Portable SF6 Recovery Unit",
    description:
      "Portable recovery unit built for SF6 gas-insulated switchgear maintenance.",
    image: "/pics/sf6-recovery/equipment-lr-p.webp",
    imageWidth: 372,
    imageHeight: 184,
    href: "/products/lr-p-portable-sf6-recovery-device",
    cataloguePdf: "/downloads/catalogues/lr-p-portable-sf6-recovery-device.pdf",
    highlightCapacity: "Recovery rate: 4 m³/h",
  },
  {
    id: "lr051",
    model: "LR051",
    tag: "Compact",
    title: "LR-051 Compact SF6 Service Unit",
    description:
      "All-in-one PLC-controlled service unit for routine GIS maintenance.",
    image: "/pics/sf6-recovery/equipment-lr051.webp",
    imageWidth: 372,
    imageHeight: 184,
    href: "/products/lr051-compact-sf6-service-unit",
    cataloguePdf: "/downloads/catalogues/lr051-compact-sf6-service-unit.pdf",
    highlightCapacity: "Recovery rate: 15 m³/h",
  },
  {
    id: "lr151",
    model: "LR151",
    tag: "Medium",
    title: "LR-151 Medium SF6 Recovery Unit",
    description:
      "Versatile gas and liquid transfer unit with scalable 300–1,000 L storage.",
    image: "/pics/sf6-recovery/equipment-lr151.webp",
    imageWidth: 372,
    imageHeight: 184,
    href: "/products/lr151-mv-hv-sf6-gas-handling-unit",
    cataloguePdf: "/downloads/catalogues/lr151-mv-hv-sf6-gas-handling-unit.pdf",
    highlightCapacity: "Recovery rate: 15 m³/h",
  },
  {
    id: "lr391",
    model: "LR391",
    tag: "Large",
    title: "LR-391 Large SF6 Recovery Unit",
    description:
      "High-capacity 30 m³/h unit handling 200–500 kg SF6 per operation.",
    image: "/pics/sf6-recovery/equipment-lr391.webp",
    imageWidth: 372,
    imageHeight: 184,
    href: "/products/lr391-high-capacity-sf6-gas-handling-unit",
    cataloguePdf: "/downloads/catalogues/lr391-high-capacity-sf6-gas-handling-unit.pdf",
    highlightCapacity: "Recovery rate: 30 m³/h",
  },
];

export const specificationComparisonModels: SpecificationComparisonModel[] = [
  {
    id: "lr-a",
    model: "LR-A",
    category: "Modular",
    rate: "4 m³/h",
    href: "/products/lr-a-modular-sf6-gas-service-cart",
    cataloguePdf: "/downloads/catalogues/lr-a-modular-sf6-gas-service-cart.pdf",
  },
  {
    id: "lr-m",
    model: "LR-M",
    category: "Mini",
    rate: "4 m³/h",
    href: "/products/lr-m-mini-sf6-gas-recovery-device",
    cataloguePdf: "/downloads/catalogues/lr-m-mini-sf6-gas-recovery-device.pdf",
  },
  {
    id: "lr-p",
    model: "LR-P",
    category: "Portable",
    rate: "4 m³/h",
    href: "/products/lr-p-portable-sf6-recovery-device",
    cataloguePdf: "/downloads/catalogues/lr-p-portable-sf6-recovery-device.pdf",
  },
  {
    id: "lr051",
    model: "LR051",
    category: "Compact",
    rate: "15 m³/h",
    href: "/products/lr051-compact-sf6-service-unit",
    cataloguePdf: "/downloads/catalogues/lr051-compact-sf6-service-unit.pdf",
  },
  {
    id: "lr151",
    model: "LR151",
    category: "Medium",
    rate: "15 m³/h",
    href: "/products/lr151-mv-hv-sf6-gas-handling-unit",
    cataloguePdf: "/downloads/catalogues/lr151-mv-hv-sf6-gas-handling-unit.pdf",
  },
  {
    id: "lr391",
    model: "LR391",
    category: "Large",
    rate: "30 m³/h",
    href: "/products/lr391-high-capacity-sf6-gas-handling-unit",
    cataloguePdf: "/downloads/catalogues/lr391-high-capacity-sf6-gas-handling-unit.pdf",
  },
];

export const specificationComparisonRows: SpecificationComparisonRow[] = [
  {
    specification: "Oil-Free Compressor",
    values: [
      "4 m³/h, final pressure: 50 bar",
      "—",
      "4 m³/h, ≤ 3 MPa",
      "15 m³/h",
      "15 m³/h",
      "30 m³/h",
    ],
  },
  {
    specification: "Vacuum Compressor",
    values: [
      "7.2 m³/h, final vacuum ≤ 1 mbar",
      "—",
      "4 m³/h, ≤ 3 MPa",
      "7.2 m³/h, final vacuum < 1 mbar",
      "15 m³/h, final vacuum ≤ 1 mbar",
      "30 m³/h, final vacuum < 1 mbar",
    ],
  },
  {
    specification: "Vacuum Pump",
    values: [
      "17 m³/h, final vacuum ≤ 1 mbar",
      "—",
      "17 m³/h, final vacuum ≤ 10 Pa",
      "64 m³/h, final vacuum ≤ 10 Pa",
      "64 m³/h, final vacuum ≤ 1 mbar",
      "64 m³/h, final vacuum < 10 Pa",
    ],
  },
  {
    specification: "Booster Filling Rate",
    values: ["—", "—", "—", "—", "5 m³/h", "Direct / pressure-assisted filling"],
  },
  {
    specification: "Operation Mode",
    values: [
      "Modular independent or combined operation",
      "Manual with inlet/outlet pressure gauges",
      "Manual control; digital vacuum gauge",
      '12" touch screen (PLC-controlled)',
      '12" touch screen',
      "Touch screen control with monitoring",
    ],
  },
  {
    specification: "Refrigeration Unit",
    values: ["1P", "Air cooler", "Air-cooled", "—", "3P", "—"],
  },
  {
    specification: "Filter Precision",
    values: [
      "Removes moisture, decomposition products & dust",
      "—",
      "Molecular sieve drying & filtration",
      "< 1 µm",
      "< 1 µm",
      "< 1 µm",
    ],
  },
  {
    specification: "Recovery Hose",
    values: [
      "DN13, 5 m (ball valve & cylinder valve / DN20 self-sealing); plus DN20, 10 m",
      "5 m wire-braided, both ends DN20 self-sealing",
      "10 m, DN19, self-sealing",
      "10 m, DN20, self-sealing",
      "DN19 × 10 m, DN20 self-sealing coupling",
      "10 m, DN20, wire-braided, self-sealing at both ends",
    ],
  },
  {
    specification: "Filling / Secondary Hose",
    values: [
      "Included (see above)",
      "5 m wire-braided (DN20 / W21.8×1/14, CGA590, G5/8 or BS8)",
      "5 m, DN13, self-sealing",
      "3 m, DN20, self-sealing",
      "DN13 × 3 m",
      "3 m, DN20, self-sealing",
    ],
  },
  {
    specification: "Working Temperature",
    values: [
      "Optional cooling for different ambient temps",
      "-10°C to +40°C",
      "—",
      "-10°C to +50°C",
      "-10°C to +40°C",
      "—",
    ],
  },
  {
    specification: "Working Humidity",
    values: ["—", "≤ 85%", "—", "< 85%", "< 85%", "—"],
  },
  {
    specification: "Power Supply",
    values: [
      "3P 5-core AC380V 50/60Hz; AC220V 60Hz; custom",
      "380V / 220V, 50Hz (customizable)",
      "3P 5-core, AC380V ±10%, 50Hz",
      "3P 5-core, AC380V, 50Hz",
      "3P 5-core, AC380V ±10%, 50Hz",
      "3P, AC380V, 50Hz",
    ],
  },
  {
    specification: "Rated Power",
    values: ["—", "3 kW (Max)", "—", "—", "25 kW", "25 kW"],
  },
  {
    specification: "Dimension (L × W × H)",
    values: [
      "Combined: 1230×630×970 mm\nModule: 630×500×532 mm",
      "1100 × 850 × 800 mm",
      "1050 × 550 × 630 mm",
      "930 × 730 × 1870 mm",
      "2850 × 1500 × 1760 mm",
      "2030 × 1230 × 1930 mm",
    ],
  },
  {
    specification: "Weight",
    values: ["275 kg", "120 kg", "100 kg", "1,200 kg", "1,800 kg", "1,500 kg"],
  },
];

export const whyChooseUsSection = {
  title: "Why Choose Us",
  lead: "From portable service equipment to integrated gas treatment systems, we provide equipment and engineering solutions for different SF6 handling requirements.",
  items: [
    {
      number: "01 /",
      title: "Comprehensive Product Range",
      description:
        "From portable recovery units to large-scale centralized treatment systems.",
    },
    {
      number: "02 /",
      title: "Integrated Gas Handling",
      description:
        "Equipment covering recovery, evacuation, purification, analysis and storage.",
    },
    {
      number: "03 /",
      title: "Application-Based Selection",
      description:
        "Configurations tailored to gas volume, equipment type and site conditions.",
    },
    {
      number: "04 /",
      title: "Technical Engineering Support",
      description:
        "Technical guidance for equipment selection, system sizing and project integration.",
    },
  ] satisfies WhyChooseUsItem[],
};

export const projectCtaSection = {
  title: "Find the Right SF6 Solution for Your Project",
  description:
    "Tell us about your application, gas volume, and site requirements. Our engineering team will help identify a suitable recovery, purification, or reclamation configuration.",
  audienceNote:
    "For utilities, OEMs, service contractors, and specialized gas-handling projects.",
  buttonLabel: "Contact a specialist",
};
