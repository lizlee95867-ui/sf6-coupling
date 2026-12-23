type SiteConfig = {
  site_domain: string;
  site_name: string;
  site_description: string;
  brand: {
    legalName: string;
    logoPath: string;
    logoUrl: string;
    socialLinks: string[];
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    hoursLong: string;
    hoursShort: string;
  };
  footer: {
    copyrightName: string;
    copyrightYears: string;
    summary: string;
  };
};

export const siteConfig: SiteConfig = {
  site_name: "SF6 Couplings",
  site_description:
    "Industrial SF6 Gas Handling & GIS Fittings — DILO-compatible self-sealing couplings (DN6, DN8, DN20, DN40), OEM switchgear adapters, CGA 590 / DIN 477 cylinder connections, ball valves, and adapter kits.",
  site_domain: "https://sf6couplings.com",
  brand: {
    legalName: "SF6Couplings.com",
    logoPath: "/logo.png",
    logoUrl: "https://sf6couplings.com/logo.png",
    socialLinks: [],
  },
  contact: {
    phone: "+86 371 68988008",
    email: "sales@sf6couplings.com",
    address: "Industrial Manufacturing Park",
    hoursLong: "Monday - Friday: 9:00 AM - 6:00 PM",
    hoursShort: "Mon-Fri: 9:00-18:00",
  },
  footer: {
    copyrightName: "SF6Couplings.com",
    copyrightYears: "2026",
    summary: "SF6 Gas Handling & GIS Fittings.",
  },
};
