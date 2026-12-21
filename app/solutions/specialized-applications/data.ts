export type SpecializedAppItem = {
  id: string;
  leftTitle: string;
  leftBrief: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  rightTitle: string;
  rightDescription: string;
  gasHandlingConsiderations?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  isInquiryCta?: boolean;
  ctaLabel?: string;
};

export type ManagementStrategyItem = {
  number: string;
  title: string;
  description: string;
  iconKey: "consumption" | "open-process" | "closed-system" | "small-volume";
};

export type SafetyConsiderationItem = {
  title: string;
  description: string;
  iconKey: "safety" | "emission" | "quality";
};

export const specializedBanner = {
  badge: "Solutions · Applications",
  navTitle: "Specialized Applications",
  title: "SF6 Applications Beyond Power T&D Industry",
  description:
    "Beyond its general role in the electrical power industry, SF6 gas is also used in semiconductor manufacturing, magnesium processing, scientific research and certain medical procedures. These applications rely on different properties of SF6 gas. Each use brings different requirements for gas quality, handling and safety.",
  image: "/pics/solutions/specialized-applications/specialized-applications-banner.webp",
  imageWidth: 1920,
  imageHeight: 661,
  imageAlt:
    "SF6 specialized applications across ophthalmology, magnesium processing, particle accelerators and semiconductor plasma etching",
};

export const specializedApplications: SpecializedAppItem[] = [
  {
    id: "semiconductor-etching",
    leftTitle: "Semiconductor Etching",
    leftBrief: "Plasma etching & chamber cleaning",
    icon: "/pics/solutions/specialized-applications/semiconductor-etching-icon.webp",
    iconWidth: 192,
    iconHeight: 192,
    rightTitle: "SF6 in Semiconductor Etching",
    rightDescription:
      "SF6 is used in plasma etching to remove selected materials from silicon wafers. It is also used in certain chamber-cleaning processes during semiconductor production.",
    gasHandlingConsiderations:
      "Process gas purity, accurate delivery and exhaust treatment are essential. Since SF6 gas is consumed or transformed during plasma processing, recovery from the process chamber is generally not practical.",
    image: "/pics/solutions/specialized-applications/semiconductor-etching.webp",
    imageWidth: 1400,
    imageHeight: 502,
    imageAlt: "Silicon wafer inside a semiconductor plasma etching chamber using SF6 process gas",
  },
  {
    id: "magnesium-processing",
    leftTitle: "Magnesium Processing",
    leftBrief: "Molten metal cover gas",
    icon: "/pics/solutions/specialized-applications/magnesium-processing-icon.webp",
    iconWidth: 192,
    iconHeight: 192,
    rightTitle: "SF6 in Magnesium Processing",
    rightDescription:
      "SF6 gas has historically been used as a protective cover gas over molten magnesium, helping limit oxidation during melting and casting.",
    gasHandlingConsiderations:
      "Where SF6 remains in use, accurate gas mixing, controlled dosing and cylinder consumption tracking help reduce emissions. Alternative cover gases and applicable environmental requirements should also be considered.",
    image: "/pics/solutions/specialized-applications/magnesium-processing.webp",
    imageWidth: 1400,
    imageHeight: 502,
    imageAlt: "Foundry operator handling molten magnesium protected by SF6 cover gas",
  },
  {
    id: "particle-accelerators",
    leftTitle: "Particle Accelerators",
    leftBrief: "High-voltage insulation",
    icon: "/pics/solutions/specialized-applications/particle-accelerators-icon.webp",
    iconWidth: 192,
    iconHeight: 192,
    rightTitle: "SF6 in Particle Accelerators",
    rightDescription:
      "SF6 is used as an insulating gas in certain electrostatic particle accelerators and high-voltage research vessels. Its dielectric properties support operation under strong electric fields.",
    gasHandlingConsiderations:
      "Large sealed vessels require reliable gas-quality checks, leak-tight connections and controlled recovery. Moisture and decomposition products should be assessed before gas is returned to service.",
    image: "/pics/solutions/specialized-applications/particle-accelerators.webp",
    imageWidth: 1400,
    imageHeight: 502,
    imageAlt: "Electrostatic particle accelerator pressure vessel insulated with SF6 gas",
  },
  {
    id: "acoustic-glass",
    leftTitle: "Acoustic Glass",
    leftBrief: "Sealed glazing applications",
    icon: "/pics/solutions/specialized-applications/acoustic-glass-icon.webp",
    iconWidth: 192,
    iconHeight: 192,
    rightTitle: "SF6 in Acoustic Glass",
    rightDescription:
      "SF6 has been used, sometimes blended with argon, in sealed double-glazed windows to improve acoustic insulation and reduce sound transmission.",
    gasHandlingConsiderations:
      "Gas retention depends on the integrity of the sealed glazing cavity. Manufacturing processes require controlled gas filling, while end-of-life units need appropriate handling to prevent emissions.",
    image: "/pics/solutions/specialized-applications/acoustic-glass.webp",
    imageWidth: 1400,
    imageHeight: 502,
    imageAlt: "Architectural sealed acoustic double-glazed glass facade",
  },
  {
    id: "ophthalmology",
    leftTitle: "Ophthalmology",
    leftBrief: "Intraocular tamponade",
    icon: "/pics/solutions/specialized-applications/ophthalmology-icon.webp",
    iconWidth: 192,
    iconHeight: 192,
    rightTitle: "SF6 in Ophthalmology",
    rightDescription:
      "Medical-grade SF6 is used in selected vitreoretinal procedures as a temporary intraocular gas tamponade. The gas bubble helps hold the retina in position during healing.",
    gasHandlingConsiderations:
      "Medical applications require medical-grade gas, controlled concentrations and appropriate supply systems. Gas purity and contamination prevention are particularly important.",
    image: "/pics/solutions/specialized-applications/ophthalmology.webp",
    imageWidth: 1400,
    imageHeight: 502,
    imageAlt: "Ophthalmic vitreoretinal surgical procedure utilizing medical-grade SF6 gas",
  },
  {
    id: "lab-research",
    leftTitle: "Lab Research",
    leftBrief: "Gas quality & precision testing",
    icon: "/pics/solutions/specialized-applications/lab-research-icon.svg",
    iconWidth: 128,
    iconHeight: 128,
    rightTitle: "SF6 in Lab Research",
    rightDescription:
      "Specialist laboratories analyse SF6 samples for purity, moisture and decomposition products. These measurements help determine gas condition and suitability for further use.",
    gasHandlingConsiderations:
      "Reliable results depend on representative sampling, clean transfer connections and suitable analytical instruments. Sample integrity and measurement accuracy are essential for meaningful results.",
    image: "/pics/solutions/specialized-applications/lab-research.webp",
    imageWidth: 655,
    imageHeight: 235,
    imageAlt: "Laboratory gas analysis bench testing SF6 purity, moisture and decomposition products",
  },
  {
    id: "more-applications",
    leftTitle: "More Applications",
    leftBrief: "Custom process inquiry",
    icon: "/pics/solutions/specialized-applications/more-applications.webp",
    iconWidth: 192,
    iconHeight: 192,
    rightTitle: "Is Your SF6 Application Not Listed?",
    rightDescription:
      "Tell us how SF6 is used in your process. Our team can help identify suitable gas-handling, recovery and monitoring equipment.",
    isInquiryCta: true,
    ctaLabel: "Discuss Your Application",
  },
];

export const gasManagementStrategies: ManagementStrategyItem[] = [
  {
    number: "01",
    title: "Process Gas Consumption",
    description:
      "SF6 is consumed and chemically transformed during plasma etching. Gas management focuses on feed-gas quality, controlled delivery, exhaust treatment and workplace safety monitoring.",
    iconKey: "consumption",
  },
  {
    number: "02",
    title: "Open-Process Gas Use",
    description:
      "SF6 is used as a protective cover gas over molten magnesium. Accurate dosing, gas consumption tracking and emission management are key considerations.",
    iconKey: "open-process",
  },
  {
    number: "03",
    title: "Closed-System Gas Management",
    description:
      "SF6 remains contained within sealed equipment during operation. Gas management focuses on leak prevention, quality testing, recovery and refilling during maintenance.",
    iconKey: "closed-system",
  },
  {
    number: "04",
    title: "Controlled Small-Volume Applications",
    description:
      "These applications require carefully controlled gas quality and supply. Handling priorities include purity verification, clean transfer and accurate gas sampling.",
    iconKey: "small-volume",
  },
];

export const safetyConsiderations: SafetyConsiderationItem[] = [
  {
    title: "Workplace Safety",
    description:
      "SF6 can accumulate in poorly ventilated areas and reduce oxygen levels. Ventilation, gas detection and safe working procedures should reflect site conditions.",
    iconKey: "safety",
  },
  {
    title: "Emission Prevention",
    description:
      "SF6 is a potent greenhouse gas. Leak prevention, controlled transfer and recovery where practical help limit emissions.",
    iconKey: "emission",
  },
  {
    title: "Gas Quality",
    description:
      "Purity, moisture and contamination limits depend on the application. Gas testing and handling procedures should follow the relevant specifications.",
    iconKey: "quality",
  },
];
