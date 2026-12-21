export type TreatmentEquipmentCard = {
  id: string;
  model: string;
  tag: "Reuse" | "Centralized" | "UHV" | "Mobile";
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  href: string;
};

export type TreatmentComparisonModel = {
  id: string;
  model: string;
  category: string;
};

export type TreatmentComparisonRow = {
  specification: string;
  values: [string, string, string, string];
};

export const treatmentHero = {
  title: "SF6 Reuse & Deeply Gas Purification",
  paragraphs: [
    "Specialized SF6 treatment equipment engineered for deep purification, centralized processing, and large-volume field operations, for SF6 reuse. Covering centralized treatment centers, dual-column distillation units, 1000 kV UHV GIS treatment systems, and truck-mounted mobile workstations, these systems handle SF6 gas recovery, evacuation, deep purification, and refilling.",
    "Deployed across centralized gas-insulated facilities, UHV substations, and large GIS/GIL projects, each system handles SF6 gas to meet or exceed applicable quality standards—supporting safe SF6 reuse and raising operational economy.",
  ],
  image: "/pics/sf6-treatment/sf6-treatment-banner.webp",
  imageAlt:
    "Mobile SF6 reuse and deep gas purification workstation operating at a high-voltage substation",
  imageWidth: 1358,
  imageHeight: 1159,
};

export const treatmentSchematic = {
  title: "SF6 Reuse & Regeneration",
  source: {
    label: "GIS Compartment",
    image: "/pics/sf6-treatment/component-gas-insulated-switchgear.webp",
    width: 1000,
    height: 1000,
  },
  coreUnit: {
    label: "SF6 Deeply Purification Equipment",
    image: "/pics/sf6-treatment/component-sf6-deeply-purification-equipment.webp",
    width: 800,
    height: 800,
  },
  row1: [
    {
      id: "oil-free-compressor",
      label: "Oil-Free Compressor",
      image: "/pics/sf6-treatment/component-oil-free-compressor.webp",
      width: 800,
      height: 800,
    },
    {
      id: "vacuum-pump",
      label: "Vacuum Pump",
      image: "/pics/sf6-treatment/component-vacuum-pump.webp",
      width: 800,
      height: 800,
    },
    {
      id: "filter",
      label: "Filter",
      image: "/pics/sf6-treatment/component-filter.webp",
      width: 299,
      height: 562,
    },
  ],
  row2: [
    {
      id: "vacuum-compressor",
      label: "Vacuum Compressor",
      image: "/pics/sf6-treatment/component-vacuum-compressor.webp",
      width: 800,
      height: 800,
    },
    {
      id: "refrigerator-unit",
      label: "Refrigerator Unit",
      image: "/pics/sf6-treatment/component-refrigerator-unit.webp",
      width: 800,
      height: 800,
    },
    {
      id: "booster",
      label: "Booster",
      image: "/pics/sf6-treatment/component-booster.webp",
      width: 800,
      height: 800,
    },
  ],
  storage: {
    label: "SF6 Cylinder Storage",
    image: "/pics/sf6-treatment/component-sf6-cylinder-storage.webp",
    width: 1200,
    height: 1200,
  },
};

export const treatmentEquipmentCards: TreatmentEquipmentCard[] = [
  {
    id: "lt300j",
    model: "LT300J",
    tag: "Reuse",
    title: "LT300J SF6 Recovery and Rectification System",
    description:
      "Deep-purification SF6 handling unit that goes beyond standard recovery carts to restore contaminated SF6 to reusable quality.",
    image: "/pics/sf6-treatment/equipment-lt300j.webp",
    imageWidth: 597,
    imageHeight: 192,
    href: "/products/lt300j-sf6-recovery-and-rectification-system",
  },
  {
    id: "lt101j",
    model: "LT101J",
    tag: "Centralized",
    title: "LT101J Centralized SF6 Recovery and Treatment System",
    description:
      "One-stop centralized treatment hub for quantities of SF6 gas—fewer handling steps and higher purification efficiency.",
    image: "/pics/sf6-treatment/equipment-lt101j.webp",
    imageWidth: 597,
    imageHeight: 192,
    href: "/products/lt101j-centralized-sf6-recovery-and-treatment-system",
  },
  {
    id: "lt1000",
    model: "LT1000",
    tag: "UHV",
    title: "LT1000 UHV GIS SF6 Gas Handling System",
    description:
      "Purpose-built heavy-duty gas handling system for 1000 kV UHV GIS commissioning and maintenance.",
    image: "/pics/sf6-treatment/equipment-lt1000.webp",
    imageWidth: 597,
    imageHeight: 192,
    href: "/products/lt1000-uhv-gis-sf6-gas-handling-system",
  },
  {
    id: "lt1001",
    model: "LT1001",
    tag: "Mobile",
    title: "LT1001 Mobile Integrated Mobile SF6 Service Workstation",
    description:
      "Ready-to-deploy mobile service workstation combining full-process handling with IoT remote monitoring for projects.",
    image: "/pics/sf6-treatment/equipment-lt1001.webp",
    imageWidth: 597,
    imageHeight: 192,
    href: "/products/lt1001-mobile-integrated-mobile-sf6-service-workstation",
  },
];

export const treatmentComparisonModels: TreatmentComparisonModel[] = [
  {
    id: "lt300j",
    model: "LT300J",
    category: "Recovery & Rectification",
  },
  {
    id: "lt101j",
    model: "LT101J",
    category: "Centralized Treatment",
  },
  {
    id: "lt1000",
    model: "LT1000",
    category: "UHV GIS Handling",
  },
  {
    id: "lt1001",
    model: "LT1001",
    category: "Mobile Workstation",
  },
];

export const treatmentComparisonRows: TreatmentComparisonRow[] = [
  {
    specification: "Compressor",
    values: ["38 m³/h", "38 m³/h", "— (Booster: 5 m³/h)", "—"],
  },
  {
    specification: "Vacuum Compressor",
    values: ["31.3 m³/h", "31.3 m³/h", "—", "—"],
  },
  {
    specification: "Vacuum Pump / Pumping Speed",
    values: ["64 m³/h (max)", "64 m³/h", "17 m³/h", "500 m³/h"],
  },
  {
    specification: "Recovery / Purification Rate",
    values: [
      "150 kg/h recovery speed",
      "80 kg/h purification rate (~60 t/year)",
      "120 m³/h recovery rate",
      "60 m³/h recovery; 160 m³/h neg.-pressure recovery",
    ],
  },
  {
    specification: "Filling / Refilling Rate",
    values: ["80 kg/h (gaseous state)", "80 kg/h (Max)", "250 kg/h", "150 kg/h"],
  },
  {
    specification: "Ultimate / Final Vacuum",
    values: [
      "≤ 10 Pa",
      "≤ 10 Pa",
      "≤ 10 Pa (limited degree)",
      "≤ 0.8 Pa (limited pressure ≤ 100 Pa)",
    ],
  },
  {
    specification: "Inlet / Refilling / Design Pressure",
    values: [
      "Cylinder refill: < 3.5 MPa",
      "Inlet: < 0.6 MPa | Refill: ≤ 3.5 MPa",
      "Design pressure: 5 MPa",
      "Gas-filling pressure: 0.1–1.0 MPa",
    ],
  },
  {
    specification: "Storage / Buffer Tank",
    values: [
      "300 L storage tank",
      "220 L buffer tank",
      "300 L storage tank + two 4-cylinder tilting groups",
      "1,600 L total (six integrated storage tanks)",
    ],
  },
  {
    specification: "Control & Operation",
    values: [
      "PLC automatic operation + touchscreen",
      "PLC + touchscreen + remote real-time monitoring",
      "Wireless linked control + electronic weighing",
      "Digital control room + remote real-time monitoring",
    ],
  },
  {
    specification: "Mobility / Special Handling",
    values: [
      "Wheeled unit with separate recovery/refilling pipelines",
      "Modular rail-mounted sections (pre-treatment, power, purification)",
      "Self-propelled (3 km), 8 t self-load/unload, 1.5 t crane",
      "Vehicle-mounted mobile service center (truck-integrated)",
    ],
  },
  {
    specification: "Ambient Temperature",
    values: ["-10°C to +40°C", "10°C to +40°C", "—", "—"],
  },
  {
    specification: "Relative Humidity",
    values: ["< 90% RH", "< 85% (no condensation)", "—", "—"],
  },
  {
    specification: "Power Supply",
    values: [
      "3P 5-core, AC 380V ±10%, 50Hz",
      "3P 5-core, AC 380V ±10%, 50Hz",
      "—",
      "3P 5-core, AC 380V ±10%, 50Hz",
    ],
  },
  {
    specification: "Power Consumption / Rating",
    values: ["—", "65 kW", "—", "70 kW"],
  },
  {
    specification: "Dimension (L × W × H)",
    values: ["2400 × 1400 × 2150 mm", "—", "4850 × 1800 × 2700 mm", "—"],
  },
];

export const treatmentWhyChooseUs = {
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
  ],
};

export const treatmentProjectCta = {
  title: "Find the Right SF6 Solution for Your Project",
  description:
    "Tell us about your application, gas volume, and site requirements. Our engineering team will help identify a suitable recovery, purification, or reclamation configuration.",
  audienceNote:
    "For utilities, OEMs, service contractors, and specialized gas-handling projects.",
  buttonLabel: "Contact a specialist",
};
