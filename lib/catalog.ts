import rawProducts from "@/data/catalog-products.json";

export type CatalogSpec = {
  label: string;
  value: string;
};

export type CatalogProduct = {
  slug: string;
  modelNo: string;
  name: string;
  title: string;
  category:
    | "self-sealing-couplings"
    | "switchgear-adapters"
    | "adapter-kits"
    | "cylinder-adapters"
    | "ball-valves"
    | "soldering-unions"
    | "accessories";
  dnSize: string;
  material: string;
  pressure: string;
  thread: string;
  oemBrands: string[];
  description: string;
  highlights: string[];
  specs: CatalogSpec[];
  primaryImage: string;
  dimensionImage: string;
  galleryImages: string[];
  hasCad: boolean;
};

export const catalogProducts: CatalogProduct[] = rawProducts as CatalogProduct[];

export const CATEGORY_LIST = [
  { slug: "self-sealing-couplings", label: "Self-Sealing Couplings" },
  { slug: "switchgear-adapters", label: "Switchgear Adapters" },
  { slug: "adapter-kits", label: "Adapter Kits & Cases" },
  { slug: "cylinder-adapters", label: "Cylinder Adapters & Hoses" },
  { slug: "ball-valves", label: "SF6 Ball Valves" },
  { slug: "soldering-unions", label: "Soldering Unions & Plugs" },
] as const;

export const OEM_BRAND_LIST = [
  { slug: "DILO Compatible", label: "DILO Compatible" },
  { slug: "ABB / Hitachi Energy", label: "ABB / Hitachi Energy" },
  { slug: "Siemens", label: "Siemens" },
  { slug: "GE / Alstom / Areva", label: "GE / Alstom / Areva" },
  { slug: "Schneider Electric", label: "Schneider Electric" },
  { slug: "Mitsubishi / Toshiba", label: "Westinghouse / Magrini" },
] as const;

export const DN_SIZE_LIST = [
  { slug: "DN8", label: "DN8 Series" },
  { slug: "DN20", label: "DN20 Series" },
  { slug: "DN6", label: "DN6 Micro-Bore" },
  { slug: "DN40", label: "DN40 High-Flow" },
  { slug: "DN8 / DN20", label: "DN8 / DN20 Transitions" },
  { slug: "DN20 / DN40", label: "DN20 / DN40 Transitions" },
] as const;

export type HomeSectionCard = {
  title: string;
  subtitle?: string;
  image: string;
  href: string;
  partNo?: string;
};

export type HomeCatalogSection = {
  id: string;
  title: string;
  viewAllHref: string;
  columns?: 6 | 5 | 4;
  items: HomeSectionCard[];
};

export const HOME_CATALOG_SECTIONS: HomeCatalogSection[] = [
  {
    id: "self-sealing-couplings",
    title: "Self-Sealing Couplings",
    viewAllHref: "/catalog?category=self-sealing-couplings",
    columns: 6,
    items: [
      {
        title: "DN8 Groove Part (Male)",
        partNo: "VK/A-02/8 P",
        image: "/products/vk-a-02-8-p/product.png",
        href: "/products/vk-a-02-8-p",
      },
      {
        title: "DN8 Tongue Part (Female)",
        partNo: "VK/F-02/8 P",
        image: "/products/vk-f-02-8-p/product.png",
        href: "/products/vk-f-02-8-p",
      },
      {
        title: "DN20 Groove Part (Male)",
        partNo: "VK/BG-03/20 P",
        image: "/products/vk-bg-03-20-p/product.png",
        href: "/products/vk-bg-03-20-p",
      },
      {
        title: "DN20 Tongue Part (Female)",
        partNo: "VK/F-02/20 T",
        image: "/products/vk-f-02-20-t/product.png",
        href: "/products/vk-f-02-20-t",
      },
      {
        title: "Flange Couplings",
        partNo: "3-685-R001 T",
        image: "/products/3-685-r001-t/product.png",
        href: "/products/3-685-r001-t",
      },
      {
        title: "DN6 Micro-Bore",
        partNo: "3-408-R007 T",
        image: "/products/3-408-r007-t/product.png",
        href: "/catalog?dn=DN6",
      },
    ],
  },
  {
    id: "switchgear-adapters",
    title: "Switchgear Adapters",
    viewAllHref: "/catalog?category=switchgear-adapters",
    columns: 6,
    items: [
      {
        title: "ABB / ASEA Adapters",
        partNo: "6-1033-R001",
        image: "/products/6-1033-r001/product.png",
        href: "/products/6-1033-r001",
      },
      {
        title: "Siemens GIS Adapters",
        partNo: "SK-279-R002 P",
        image: "/products/sk-279-r002-p/product.png",
        href: "/products/sk-279-r002-p",
      },
      {
        title: "Westinghouse Adapters",
        partNo: "6-1027-R001",
        image: "/products/6-1027-r001/product.png",
        href: "/products/6-1027-r001",
      },
      {
        title: "Magrini Adapters",
        partNo: "6-1058-R001",
        image: "/products/6-1058-r001/product.png",
        href: "/products/6-1058-r001",
      },
      {
        title: "Hansen Adapters",
        partNo: "3-920-R002 P",
        image: "/products/3-920-r002-p/product.png",
        href: "/products/3-920-r002-p",
      },
      {
        title: "DN8 / DN20 Transitions",
        partNo: "3-251-R001 P",
        image: "/products/3-251-r001-p/product.png",
        href: "/products/3-251-r001-p",
      },
    ],
  },
  {
    id: "adapter-kits",
    title: "Adapter Kits & Cases",
    viewAllHref: "/catalog?category=adapter-kits",
    columns: 4,
    items: [
      {
        title: "DN20 V3 Adapter Kit",
        partNo: "AKDN20V3",
        image: "/products/akdn20v3/product.png",
        href: "/products/akdn20v3",
      },
      {
        title: "DN8 Testing & Filling Kit",
        partNo: "AKDN8TF",
        image: "/products/akdn8tf/product.png",
        href: "/products/akdn8tf",
      },
      {
        title: "DN40–DN20 Adapter Kit",
        partNo: "AKDN4020",
        image: "/products/akdn4020/product.png",
        href: "/products/akdn4020",
      },
      {
        title: "Adapter & Service Hose Kit",
        partNo: "ASHK",
        image: "/products/ashk/product.png",
        href: "/products/ashk",
      },
    ],
  },
  {
    id: "cylinder-adapters",
    title: "Cylinder Adapters & Hoses",
    viewAllHref: "/catalog?category=cylinder-adapters",
    columns: 6,
    items: [
      {
        title: "CGA 590 (US Cylinder)",
        partNo: "3-245-R001 P",
        image: "/products/3-245-r001-p/product.png",
        href: "/products/3-245-r001-p",
      },
      {
        title: "DIN 477 No. 6 (EU)",
        partNo: "3-316-R001 P",
        image: "/products/3-316-r001-p/product.png",
        href: "/products/3-316-r001-p",
      },
      {
        title: "DIN 477 No. 7 (CN)",
        partNo: "3-643-R001 P",
        image: "/products/3-643-r001-p/product.png",
        href: "/products/3-643-r001-p",
      },
      {
        title: "DIN 477 No. 8 (Reuse)",
        partNo: "3-851-R002 P",
        image: "/products/3-851-r002-p/product.png",
        href: "/products/3-851-r002-p",
      },
      {
        title: "BS No. 3 (UK Cylinder)",
        partNo: "3-245-R002 P",
        image: "/products/3-245-r002-p/product.png",
        href: "/products/3-245-r002-p",
      },
      {
        title: "5m Storage Hoses",
        partNo: "6-1041-R050",
        image: "/products/6-1041-r050/product.png",
        href: "/products/6-1041-r050",
      },
    ],
  },
  {
    id: "ball-valves",
    title: "SF6 Ball Valves",
    viewAllHref: "/catalog?category=ball-valves",
    columns: 4,
    items: [
      {
        title: "DN8 Ball Valve",
        partNo: "3-365-R001 P",
        image: "/products/3-365-r001-p/product.png",
        href: "/products/3-365-r001-p",
      },
      {
        title: "DN8 Handwheel Valve",
        partNo: "3-365-R008 P",
        image: "/products/3-365-r008-p/product.png",
        href: "/products/3-365-r008-p",
      },
      {
        title: "DN20 Ball Valve",
        partNo: "3-383-R001 P",
        image: "/products/3-383-r001-p/product.png",
        href: "/products/3-383-r001-p",
      },
      {
        title: "DN40 Ball Valve",
        partNo: "3-679-R001 P",
        image: "/products/3-679-r001-p/product.png",
        href: "/products/3-679-r001-p",
      },
    ],
  },
  {
    id: "soldering-unions",
    title: "Soldering Unions & Plugs",
    viewAllHref: "/catalog?category=soldering-unions",
    columns: 6,
    items: [
      {
        title: "Soldering Stub Unions",
        partNo: "ML1A-AD15 P",
        image: "/products/ml1a-ad15-p/product.png",
        href: "/products/ml1a-ad15-p",
      },
      {
        title: "Screw-In Brass Unions",
        partNo: "ML1BO-AD10 P",
        image: "/products/ml1bo-ad10-p/product.png",
        href: "/products/ml1bo-ad10-p",
      },
      {
        title: "Screw-In Aluminum Unions",
        partNo: "ML1BO-AD10 T",
        image: "/products/ml1bo-ad10-t/product.png",
        href: "/products/ml1bo-ad10-t",
      },
      {
        title: "Gauge Unions",
        partNo: "3-328-R020 P",
        image: "/products/3-328-r020-p/product.png",
        href: "/products/3-328-r020-p",
      },
      {
        title: "G-Thread Plugs",
        partNo: "VST03/G1/2A T",
        image: "/products/vst03-g1-2a-t/product.png",
        href: "/products/vst03-g1-2a-t",
      },
      {
        title: "Metric Fine Plugs",
        partNo: "VST03/M16X1,5",
        image: "/products/vst03-m16x1-5/product.png",
        href: "/products/vst03-m16x1-5",
      },
    ],
  },
];

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return catalogProducts.find((p) => p.slug === slug);
}

export function getCategoryLabel(slug: string): string {
  return CATEGORY_LIST.find((c) => c.slug === slug)?.label || slug;
}

export function filterCatalogProducts(params: {
  q?: string;
  category?: string;
  brand?: string;
  dn?: string;
  hasCad?: boolean;
}): CatalogProduct[] {
  const q = (params.q || "").trim().toLowerCase();
  return catalogProducts.filter((p) => {
    if (params.category) {
      if (params.category === "cylinder-adapters") {
        if (p.category !== "cylinder-adapters" && p.category !== "accessories") {
          return false;
        }
      } else if (p.category !== params.category) {
        return false;
      }
    }
    if (params.brand && !p.oemBrands.some((b) => b.toLowerCase() === params.brand!.toLowerCase())) {
      return false;
    }
    if (params.dn && p.dnSize.toLowerCase() !== params.dn.toLowerCase()) return false;
    if (params.hasCad && !p.hasCad) return false;
    if (q) {
      const haystack = [
        p.modelNo,
        p.name,
        p.title,
        p.dnSize,
        p.material,
        p.thread,
        p.pressure,
        p.category,
        ...p.oemBrands,
        ...p.specs.map((s) => `${s.label} ${s.value}`),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}
