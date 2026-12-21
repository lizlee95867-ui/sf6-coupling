export type SolutionNavItem = {
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
};

export type SolutionNavGroup = {
  key: "by-need" | "by-customer";
  name: string;
  eyebrow: string;
  description: string;
  items: SolutionNavItem[];
};

export const solutionGroups: SolutionNavGroup[] = [
  {
    key: "by-need",
    name: "Applications",
    eyebrow: "Application Scenarios",
    description:
      "Engineered SF6 monitoring, leak detection, analysis, and closed-loop gas handling tailored to specific site constraints.",
    items: [
      {
        title: "Underground GIS",
        subtitle:
          "A space-conscious SF6 solution covering monitoring, leak detection and gas handling where space and access are limited",
        href: "/solutions/underground-gis",
      },
      {
        title: "Offshore Substations",
        subtitle:
          "A marine-adapted SF6 solution covering gas quality analysis, leak detection, recovery, purification and online moisture treatment",
        href: "/solutions/offshore-substations",
      },
      {
        title: "Cold-Climate Substations",
        subtitle:
          "Temperature-adapted SF6 monitoring, leak inspection and controlled gas handling for extreme low-temperature substations",
        href: "/solutions/cold-climate-substations",
      },
      {
        title: "SF6 Cylinder Storage",
        subtitle:
          "Intelligent fixed-position cylinder storage with identification labels, magnetic retrieval and centralized control",
        href: "/solutions/sf6-cylinder-storage",
      },
      {
        title: "Hydropower Substations",
        subtitle:
          "Practical SF6 monitoring, leak detection, analysis and gas handling for hydropower plants and humid underground switchyards",
        href: "/solutions/hydropower-substations",
      },
      {
        title: "Specialized Applications",
        subtitle:
          "SF6 gas handling, monitoring and quality strategies beyond power T&D—semiconductor, magnesium, accelerators, acoustic glass, ophthalmology & labs",
        href: "/solutions/specialized-applications",
      },
    ],
  },
  {
    key: "by-customer",
    name: "By Customer",
    eyebrow: "Industry Segments",
    description:
      "Proven field configurations supporting grid utilities, GIS manufacturers, EPC contractors, and regional gas centers.",
    items: [
      {
        title: "Underground Substation Operators",
        subtitle: "24/7 safety monitoring and lifecycle gas service for urban power grids",
        href: "/projects/sf6-gas-handling-for-underground-substation",
      },
      {
        title: "GIS Equipment Manufacturers",
        subtitle: "Factory charging, recovery, and gas reuse across R&D and FAT testing lines",
        href: "/projects/sf6-use-for-gas-insulated-switchgear-manufacturers",
      },
      {
        title: "Ultra-High Voltage Utilities",
        subtitle: "High-capacity evacuation, filling, and servicing for 750kV & 1000kV assets",
        href: "/projects/ultra-high-voltage-sf6-handling-equipment",
      },
      {
        title: "SF6 Recovery & Regeneration Centers",
        subtitle: "Centralized purification, rectification, and closed-loop gas reuse hubs",
        href: "/projects/sf6-gas-handling-and-regeneration-base",
      },
    ],
  },
];
