export type ByNeedSlug =
  | "underground-gis"
  | "offshore-substations"
  | "cold-climate-substations"
  | "sf6-cylinder-storage"
  | "hydropower-substations";

export type ChallengeBullet = {
  title: string;
  description: string;
};

export type ApplyStep = {
  number: string;
  shortLabel?: string;
  title: string;
  modelTag?: string;
  description: string;
  applicableEquipment?: string;
  relatedModels?: string[];
};

export type OnSitePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ByNeedSolution = {
  slug: ByNeedSlug;
  navTitle: string;
  shortTitle: string;
  badge: string;
  heroTitle: string;
  heroDescription: string;
  bannerImage: string;
  bannerAlt: string;
  challenges: {
    heading: string;
    intro: string;
    bulletLead: string;
    bullets: ChallengeBullet[];
    outro: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
  };
  integratedSolution: {
    heading: string;
    description: string;
    image?: string;
    imageWidth?: number;
    imageHeight?: number;
    imageAlt?: string;
  };
  applySection: {
    heading: string;
    items: ApplyStep[];
  };
  onSiteSection: {
    heading: string;
    description: string;
    photos: OnSitePhoto[];
  };
  faqs: FaqItem[];
  cta: {
    heading: string;
    description: string;
    email: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
};

export const byNeedSolutions: ByNeedSolution[] = [
  {
    slug: "underground-gis",
    navTitle: "Underground GIS",
    shortTitle: "Underground Substation Solution",
    badge: "Applications · Underground GIS",
    heroTitle: "Underground Substation Solution",
    heroDescription:
      "A space-conscious SF6 solution for underground GIS substations, covering monitoring, leak detection and gas handling where space and access are limited.",
    bannerImage:
      "/pics/solutions/underground-gis/underground-substation-solution-banner.webp",
    bannerAlt:
      "Underground GIS substation hall during equipment installation and SF6 gas commissioning",
    challenges: {
      heading: "Challenges in Underground GIS Applications",
      intro:
        "In densely populated urban areas, land is a valuable resource. Building substations underground reduces the land occupied by electrical infrastructure at ground level, leaving the surface available for other urban uses, such as public spaces, roads and buildings. This makes underground substations an important option where available land is limited.",
      bulletLead:
        "However, placing GIS equipment and SF6-related operations below ground introduces challenges for gas management:",
      bullets: [
        {
          title: "Fire Safety",
          description:
            "Enclosed layouts and restricted access make firefighting and emergency operations more difficult.",
        },
        {
          title: "Flooding & Water Ingress",
          description:
            "Heavy rainfall can cause water to enter underground substations, damaging equipment and disrupting power supply.",
        },
        {
          title: "Accessibility & Lifecycle Cost",
          description:
            "Limited access makes inspections, emergency repairs and equipment replacement difficult. Drainage, ventilation and dehumidification also increase long-term operating costs.",
        },
        {
          title: "Humidity & Environmental Control",
          description:
            "High humidity causes condensation and equipment corrosion, while poor ventilation makes heat dissipation difficult.",
        },
        {
          title: "Asphyxiation Risk",
          description:
            "Leaked SF6 can accumulate in low-lying areas, reducing oxygen levels and creating an asphyxiation risk.",
        },
      ],
      outro:
        "Maintenance work presents further challenges. Recovery units, gas cylinders and connecting hoses must be transported into the underground facility and positioned near the GIS compartments. Restricted access routes, limited floor space and equipment clearances can make gas recovery and refilling operations more difficult.",
      image:
        "/pics/solutions/underground-gis/underground-substation-solution-challenges.webp",
      imageWidth: 1536,
      imageHeight: 1024,
      imageAlt:
        "Infographic showing underground GIS substation SF6 challenges including gas accumulation, oxygen risk, room alarms, leak inspection, and narrow space constraints",
    },
    integratedSolution: {
      heading: "Integrated Solution for Underground GIS Substation",
      description:
        "Underground GIS facilities require more than individual monitoring or gas-handling equipment. We provide an SF6 management solution that combines room monitoring, leak detection, gas recovery, analysis and storage to address the specific requirements.",
      image:
        "/pics/solutions/underground-gis/underground-gis-integrated-solution.webp",
      imageWidth: 1600,
      imageHeight: 900,
      imageAlt:
        "Integrated 5-station SF6 gas management architecture for an underground GIS substation covering room monitoring, leak detection, recovery, analysis, and storage",
    },
    applySection: {
      heading: "Apply the Solution",
      items: [
        {
          number: "01",
          shortLabel: "Room Monitor",
          title: "Room Monitor Control",
          description:
            "A fixed SF6 monitoring system measures gas concentration at selected locations throughout the underground GIS room. The control unit receives sensor signals and provides monitoring information and alarms for personnel on site.",
          applicableEquipment:
            "Fixed SF6 monitoring control unit, sensors and alarm unit.",
          relatedModels: ["LL34"],
        },
        {
          number: "02",
          shortLabel: "Leak Inspection",
          title: "Leak Inspection",
          description:
            "Leakage checks are carried out around GIS valves, joints, flanges and gas connections. Portable detectors help technicians locate suspected leakage points, while online detection equipment can be used where continuous monitoring is required.",
          applicableEquipment:
            "Portable SF6 leak detector and online leak detector.",
          relatedModels: ["LL32"],
        },
        {
          number: "03",
          shortLabel: "Gas Handling",
          title: "SF6 Gas Handling",
          description:
            "During underground GIS substation maintenance, suitable SF6 handling equipment transfers SF6 gas from the gas compartment into storage cylinders or tanks. Equipment selection depends on gas quantity, pressure and site access.",
          applicableEquipment:
            "SF6 recovery unit, gas-handling cart and service unit.",
          relatedModels: ["LT300J"],
        },
        {
          number: "04",
          shortLabel: "Gas Analysis",
          title: "SF6 Gas Analysis",
          description:
            "Gas analysis helps assess recovered SF6 before reuse or further treatment. The required measurements depend on the applicable gas-quality criteria and intended use.",
          applicableEquipment: "SF6 gas analyzers and diagnostic instruments.",
          relatedModels: ["LA913", "LA915"],
        },
        {
          number: "05",
          shortLabel: "Gas Storage",
          title: "SF6 Gas Storage",
          description:
            "Following recovery, SF6 is transferred to suitable cylinders or storage tanks. Weighing equipment helps record the quantity of recovered gas and manage subsequent storage, treatment or reuse.",
          applicableEquipment:
            "SF6 storage cylinders, buffer tanks and weighing accessories.",
          relatedModels: ["LK JFP"],
        },
      ],
    },
    onSiteSection: {
      heading: "On-site Application",
      description:
        "The following photographs show field operations from actual projects.",
      photos: [
        {
          src: "/pics/solutions/underground-gis/underground-gis-solution-apply-1.webp",
          alt: "Engineer connecting service fittings to an underground GIS gas valve",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/underground-gis/underground-gis-solution-apply-2.webp",
          alt: "Technicians positioning high-voltage GIS busbar modules in an indoor substation hall",
          width: 640,
          height: 480,
        },
        {
          src: "/pics/solutions/underground-gis/underground-gis-solution-apply-3.webp",
          alt: "Technician operating a portable SF6 gas analyzer beside an underground GIS bay",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/underground-gis/underground-gis-solution-apply-4.webp",
          alt: "Completed indoor GIS substation switchgear bay ready for operation",
          width: 736,
          height: 552,
        },
      ],
    },
    faqs: [
      {
        question:
          "Q1. Are electromagnetic fields from underground substations harmful to human health?",
        answer:
          "Underground substations generate extremely low-frequency (50 Hz) electromagnetic fields, which are classified as non-ionizing radiation. Unlike X-rays or nuclear radiation, these fields do not have sufficient energy to ionize atoms.",
      },
      {
        question:
          "Q2. Why do underground substations take longer to build and cost more than conventional substations?",
        answer:
          "The main challenges are often site selection, underground access and coordination with existing urban infrastructure, rather than a lack of technology or funding. Construction must often be coordinated with multiple municipal departments, including urban management, traffic authorities, landscaping and water utilities. Limited space for underground utility corridors can also lead to repeated design changes and construction delays.",
      },
      {
        question:
          "Q3. Does fixed SF6 room monitoring also detect oxygen deficiency?",
        answer:
          "Not necessarily. An SF6 monitoring system measures SF6 concentration in the monitored area. It does not measure oxygen concentration unless oxygen sensors are also included. Where oxygen deficiency monitoring is required, a separate oxygen detection system should be specified.",
      },
      {
        question:
          "Q4. Can SF6 management equipment be installed in an existing underground GIS facility?",
        answer:
          "Yes. Existing facilities can be assessed for additional monitoring and gas-handling equipment. The assessment considers the GIS room layout, available installation space, access routes, existing monitoring arrangements and gas-handling requirements. Equipment selection and installation positions are then determined according to the site conditions.",
      },
    ],
    cta: {
      heading: "Discuss Your Underground Substation Project",
      description:
        "Share your GIS layout, monitoring objectives and gas-handling requirements with our team. We can review the site conditions and discuss a suitable equipment configuration.",
      email: "sales@sf6solution.com",
    },
    seo: {
      title: "Underground Substation Solution | SF6 Gas Management for Underground GIS",
      description:
        "A space-conscious SF6 solution for underground GIS substations covering room monitor control, leak inspection, gas handling, gas analysis and gas storage.",
      keywords: [
        "underground substation solution",
        "underground GIS SF6",
        "SF6 room monitoring",
        "SF6 leak inspection",
        "SF6 gas handling",
        "SF6 gas analysis",
      ],
    },
  },
  {
    slug: "offshore-substations",
    navTitle: "Offshore Substations",
    shortTitle: "Offshore Substation Solution",
    badge: "Applications · Offshore Substations",
    heroTitle: "Offshore Substation Solution",
    heroDescription:
      "A marine-adapted SF6 solution for offshore wind substations, covering gas monitoring, leak management, moisture treatment, recovery and digital gas management.",
    bannerImage:
      "/pics/solutions/offshore-substations/offshore-substation-solution-banner.webp",
    bannerAlt: "Offshore wind turbines and marine power transmission environment",
    challenges: {
      heading: "Challenges in Offshore Substation Applications",
      intro:
        "Offshore substations act as electrical hubs for offshore wind farms. They collect electricity from multiple wind turbines, increase the voltage and prepare the power for transmission to shore through subsea export cables. Their electrical equipment is housed on the topside, where space, structural loading and access require careful planning.",
      bulletLead:
        "For SF6 systems, the offshore operating environment creates several practical challenges:",
      bullets: [
        {
          title: "Harsh Offshore Conditions",
          description:
            "High humidity and salt spray place greater demands on equipment sealing, inspection and auxiliary systems. Moisture ingress can increase the moisture content of SF6 and affect gas quality.",
        },
        {
          title: "Limited Space and Weight",
          description:
            "Heavy electrical equipment, including transformers and converters, requires substantial platform structures. Transportation, lifting and installation of these large components also involve complex offshore operations.",
        },
        {
          title: "Weather-Dependent Maintenance",
          description:
            "Offshore access depends on sea conditions and weather windows. Maintenance personnel and equipment often require specialized vessels or helicopters, making inspection, repair and equipment replacement more difficult to schedule.",
        },
        {
          title: "High Capital Costs",
          description:
            "Offshore substation platforms account for a significant share of offshore wind project investment. The costs become particularly substantial for HVDC systems, which require larger and heavier infrastructure.",
        },
      ],
      outro:
        "Effective SF6 management must therefore account for the entire service cycle, from condition monitoring and leak response to gas recovery, transportation and reuse.",
      image:
        "/pics/solutions/offshore-substations/offshore-substation-solution-challenges.webp",
      imageWidth: 1600,
      imageHeight: 900,
      imageAlt:
        "Diagram illustrating offshore wind substation SF6 challenges including salt-spray corrosion, rough sea access, remote monitoring, leak inspection, and deck space constraints",
    },
    integratedSolution: {
      heading: "Integrated Solution for Offshore Substation",
      description:
        "Offshore wind substations require an SF6 management approach that considers both topside operating conditions and the practicalities of offshore maintenance. We provide an integrated solution covering gas condition monitoring, leak investigation and sealing, online moisture treatment, compact gas recovery, deep purification and digital gas management. These capabilities support on-site operations and coordinated gas handling between offshore platforms and onshore service facilities.",
      image:
        "/pics/solutions/offshore-substations/offshore-wind-integrated-solution.webp",
      imageWidth: 1448,
      imageHeight: 1086,
      imageAlt:
        "Integrated 5-part SF6 gas management solution around an offshore wind substation platform",
    },
    applySection: {
      heading: "Apply the Solution",
      items: [
        {
          number: "01",
          shortLabel: "Gas Analysis",
          title: "SF6 Gas Quality Analysis",
          description:
            "Offshore GIS maintenance requires reliable gas-quality checks within limited service windows. Portable analyzers assess SF6 quality before maintenance decisions and gas reuse.",
          applicableEquipment: "Portable SF6 gas analyzers.",
          relatedModels: ["LA913", "LA915"],
        },
        {
          number: "02",
          shortLabel: "Leak Detection",
          title: "SF6 Leak Detection",
          description:
            "Offshore access and weather conditions limit inspection time. Portable leak detectors help locate leaks at GIS flanges, valves and gas connections, allowing maintenance teams to target repairs efficiently.",
          applicableEquipment: "Portable SF6 leak detectors.",
          relatedModels: ["LL32"],
        },
        {
          number: "03",
          shortLabel: "Recovery & Purification",
          title: "SF6 Recovery and Deep Purification",
          description:
            "Recovered SF6 from offshore GIS maintenance can be purified and regenerated for reuse, reducing new gas demand and unnecessary gas transportation.",
          applicableEquipment: "SF6 treatment system.",
          relatedModels: ["LT300J", "LT101J"],
        },
        {
          number: "04",
          shortLabel: "Density Monitoring",
          title: "SF6 Density Monitoring",
          description:
            "Offshore GIS equipment faces changing ambient temperatures and harsh weather. Temperature-compensated density monitoring distinguishes normal temperature-related variations from actual gas loss.",
          applicableEquipment: "SF6 density monitors and density transmitters.",
          relatedModels: ["LL34"],
        },
        {
          number: "05",
          shortLabel: "Moisture Treatment",
          title: "Online SF6 Moisture Treatment",
          description:
            "Moisture ingress in offshore GIS compartments can compromise gas quality. Online circulation and purification reduce moisture without interrupting normal operation, where operating conditions permit.",
          applicableEquipment:
            "Online SF6 moisture treatment and purification systems.",
          relatedModels: ["LT1001", "LR051"],
        },
      ],
    },
    onSiteSection: {
      heading: "On-site Application",
      description:
        "The following photographs show field operations from actual projects.",
      photos: [
        {
          src: "/pics/solutions/offshore-substations/offshore-substation-solution-apply-1.webp",
          alt: "Offshore wind substation SF6 field project operation 1",
          width: 504,
          height: 378,
        },
        {
          src: "/pics/solutions/offshore-substations/offshore-substation-solution-apply-2.webp",
          alt: "Offshore wind substation SF6 field project operation 2",
          width: 504,
          height: 378,
        },
        {
          src: "/pics/solutions/offshore-substations/offshore-substation-solution-apply-3.webp",
          alt: "Offshore wind substation SF6 field project operation 3",
          width: 504,
          height: 378,
        },
        {
          src: "/pics/solutions/offshore-substations/offshore-substation-solution-apply-4.webp",
          alt: "Offshore wind substation SF6 field project operation 4",
          width: 504,
          height: 378,
        },
      ],
    },
    faqs: [
      {
        question:
          "Q1. What makes SF6 management more challenging at offshore substations?",
        answer:
          "Offshore substations operate in high-humidity and salt-laden environments, where equipment sealing and gas quality require careful attention. Limited platform space, load capacity and lifting arrangements also restrict the installation of gas-handling equipment. In addition, weather conditions and vessel availability can limit access for maintenance personnel and service equipment.",
      },
      {
        question:
          "Q2. Can SF6 gas be recovered and purified directly at an offshore substation?",
        answer:
          "Yes. Mobile SF6 recovery and purification equipment can be used at offshore facilities, provided that the available space, structural loading, access and operating conditions permit. For larger projects, gas recovery, transportation and subsequent purification can also be arranged between offshore platforms and onshore service facilities.",
      },
      {
        question:
          "Q3. Can moisture in GIS gas be reduced without taking the equipment out of service?",
        answer:
          "In suitable operating conditions, gas replacement and online purification processes can reduce moisture content without taking GIS equipment out of service. The feasibility depends on the equipment design, operating conditions and applicable safety requirements.",
      },
      {
        question:
          "Q4. How can SF6 gas movements be managed across offshore and onshore facilities?",
        answer:
          "A digital cylinder management system can assign an electronic identification record to each gas cylinder. Gas source, collection, weighing, transfer and storage records can then be tracked throughout the handling process. This helps maintain clear records of SF6 gas movements between offshore platforms and onshore service facilities.",
      },
    ],
    cta: {
      heading: "Discuss Your Offshore Substation Project",
      description:
        "Share your platform layout, monitoring objectives and gas-handling requirements with our team. We can review the site conditions and discuss a suitable equipment configuration.",
      email: "sales@sf6solution.com",
    },
    seo: {
      title: "Offshore Substation Solution | Marine-Adapted SF6 Gas Management",
      description:
        "A marine-adapted SF6 solution for offshore wind substations covering gas quality analysis, leak detection, recovery and deep purification, density monitoring, and online moisture treatment.",
      keywords: [
        "offshore substation SF6 solution",
        "offshore wind SF6 management",
        "online SF6 moisture treatment",
        "SF6 recovery and deep purification",
        "SF6 density monitoring",
        "offshore GIS maintenance",
      ],
    },
  },
  {
    slug: "cold-climate-substations",
    navTitle: "Cold-Climate Substations",
    shortTitle: "Solution for Substations in Cold Regions",
    badge: "Applications · Cold-Climate Substations",
    heroTitle: "Solution for Substations in Cold Regions",
    heroDescription:
      "An SF6 solution for extreme climate substations, with temperature-adapted monitoring, leak inspection and gas handling for reliable operation in low-temperature environments.",
    bannerImage:
      "/pics/solutions/cold-climate-substations/cold-climate-substation-solution-banner.webp",
    bannerAlt:
      "Mobile SF6 gas service truck operating at a snow-covered cold-climate high-voltage substation",
    challenges: {
      heading: "Challenges in Cold-Climate Substation Applications",
      intro:
        "Substations in cold regions operate reliably through prolonged periods of freezing temperatures. For outdoor GIS installations, low temperatures affect SF6 pressure, sealing performance and the reliability of routine inspection and maintenance.",
      bulletLead: "Operators may face several practical challenges:",
      bullets: [
        {
          title: "Temperature-Related Pressure Changes",
          description:
            "As temperatures fall, SF6 pressure decreases even when no gas has escaped. Without temperature compensation, normal pressure changes can be mistaken for gas leakage.",
        },
        {
          title: "Sealing Performance",
          description:
            "Low temperatures can cause sealing materials to contract and lose flexibility, increasing the risk of leakage around flanges, valves and gas connections.",
        },
        {
          title: "Difficult Field Inspections",
          description:
            "Snow and ice can cover equipment connections and restrict access to inspection points, making leak investigation and maintenance more difficult.",
        },
        {
          title: "Instrument Performance",
          description:
            "Cold conditions can reduce battery capacity and affect instrument start-up. Portable instruments may require appropriate warm-up and calibration checks before field measurements.",
        },
      ],
      outro:
        "These conditions make temperature-compensated monitoring, reliable leak investigation and suitable gas-handling equipment important for maintaining SF6 systems in cold-climate substations.",
      image:
        "/pics/solutions/cold-climate-substations/cold-climate-substation-solution-challenges.webp",
      imageWidth: 1448,
      imageHeight: 1086,
      imageAlt:
        "Cold-climate substation challenges diagram illustrating pressure drop, frozen flange seals, icy walkways, field leak detection, and instrument battery heating",
    },
    integratedSolution: {
      heading: "Integrated Solution for Cold-Climate Substation",
      description:
        "Cold-climate substations require more than routine gas monitoring. We provide an integrated SF6 management solution combining temperature-compensated density monitoring, portable leak detection, gas-quality analysis, cylinder filling and SF6 recovery. These functions help operators distinguish temperature-related pressure changes from actual gas loss, investigate suspected leaks, verify gas quality and carry out controlled gas handling during winter maintenance.",
      image:
        "/pics/solutions/cold-climate-substations/cold-climate-substation-integrated-solution.webp",
      imageWidth: 1600,
      imageHeight: 800,
      imageAlt:
        "Integrated SF6 solution for substations in cold regions featuring gas analysis, leak detection, mobile service workstation, and temperature-compensated density monitoring",
    },
    applySection: {
      heading: "Apply the Solution",
      items: [
        {
          number: "01",
          shortLabel: "Density Monitor",
          title: "Temperature-Compensated Density Monitoring",
          modelTag: "NA1100P / NA1100P-W",
          description:
            "Monitors SF6 pressure, temperature and density with wide-range temperature compensation. Wired and wireless communication options support remote monitoring and gas-condition trend analysis.",
          relatedModels: ["LL34"],
        },
        {
          number: "02",
          shortLabel: "Leak Detection",
          title: "On-Site SF6 Leak Detection",
          modelTag: "PGAS-32",
          description:
            "A portable NDIR leak detector for checking GIS flanges, valves, fittings and other potential leak points. It provides 1 ppm resolution and a 1–5 s response time.",
          relatedModels: ["LL32"],
        },
        {
          number: "03",
          shortLabel: "Gas Quality",
          title: "SF6 Gas Quality Verification",
          modelTag: "RA912F",
          description:
            "Measures SF6 purity, moisture and decomposition products to assess gas quality during maintenance and before gas reuse.",
          relatedModels: ["LA912", "LA913"],
        },
        {
          number: "04",
          shortLabel: "Cylinder Filling",
          title: "Controlled Cylinder Filling",
          modelTag: "RF-JFC",
          description:
            "Combines cylinder weighing, pressure regulation and optional cylinder heating to support controlled SF6 filling and improve filling efficiency in cold conditions.",
          relatedModels: ["LK JFP"],
        },
        {
          number: "05",
          shortLabel: "Gas Recovery",
          title: "SF6 Gas Recovery and Refilling",
          modelTag: "RF Series",
          description:
            "Supports SF6 recovery, storage, filtration and refilling during GIS and circuit-breaker maintenance. Equipment configuration is selected according to the site conditions and operating requirements.",
          relatedModels: ["LR151", "LR391"],
        },
      ],
    },
    onSiteSection: {
      heading: "On-site Application",
      description:
        "The following photographs show field operations from actual projects.",
      photos: [
        {
          src: "/pics/solutions/cold-climate-substations/cold-climate-substation-solution-apply-1.webp",
          alt: "Cold-climate substation SF6 maintenance operation in winter conditions 1",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/cold-climate-substations/cold-climate-substation-solution-apply-2.webp",
          alt: "Cold-climate substation SF6 maintenance operation in winter conditions 2",
          width: 1080,
          height: 810,
        },
        {
          src: "/pics/solutions/cold-climate-substations/cold-climate-substation-solution-apply-3.webp",
          alt: "Cold-climate substation SF6 maintenance operation in winter conditions 3",
          width: 800,
          height: 600,
        },
        {
          src: "/pics/solutions/cold-climate-substations/cold-climate-substation-solution-apply-4.webp",
          alt: "Cold-climate substation SF6 maintenance operation in winter conditions 4",
          width: 1200,
          height: 900,
        },
      ],
    },
    faqs: [
      {
        question: "Q1. Does low temperature always indicate an SF6 leak?",
        answer:
          "No. Low temperatures can reduce SF6 pressure even when the gas quantity remains unchanged. Operators should check temperature-compensated density readings before determining whether gas has been lost. Suspected leaks should then be confirmed through on-site inspection.",
      },
      {
        question:
          "Q2. How can operators distinguish temperature-related pressure changes from actual gas leakage?",
        answer:
          "By recording pressure and temperature together and comparing the readings against the manufacturer's pressure-temperature or density reference curves. A continuing decline in compensated density may indicate actual gas loss and requires further investigation.",
      },
      {
        question:
          "Q3. Can SF6 leak detection be performed while the substation remains energized?",
        answer:
          "External leak detection can often be performed without taking equipment out of service, provided that site safety procedures and electrical clearance requirements are followed. Repairs and gas-handling operations may require planned outages.",
      },
      {
        question:
          "Q4. Which SF6 monitoring equipment is suitable for cold-climate substations?",
        answer:
          "Equipment selection depends on the site's minimum ambient temperature and the required monitoring functions. Temperature-compensated density meters, such as the NA1100P series, support monitoring across a wide temperature range. Portable instruments must also operate within their specified temperature limits.",
      },
      {
        question: "Q5. How can SF6 cylinder filling be improved in winter?",
        answer:
          "Cylinder heating can help improve filling efficiency when low temperatures affect the filling process. The RF-JFC gas filling and weighing cart offers an optional cylinder heating function, together with real-time weighing and pressure regulation.",
      },
    ],
    cta: {
      heading: "Discuss Your Cold-Climate Substation Project",
      description:
        "Share your site ambient temperature range, monitoring objectives and winter gas-handling requirements with our team. We can review the site conditions and discuss a suitable equipment configuration.",
      email: "sales@sf6solution.com",
    },
    seo: {
      title: "Solution for Substations in Cold Regions | Cold-Climate SF6 Management",
      description:
        "An SF6 solution for extreme climate substations with temperature-adapted density monitoring, NDIR leak detection, gas quality verification, heated cylinder filling and SF6 recovery.",
      keywords: [
        "solution for substations in cold regions",
        "cold-climate substation SF6 solution",
        "temperature-compensated SF6 density monitoring",
        "winter SF6 cylinder heating",
        "SF6 leak detection cold weather",
        "NA1100P SF6 monitor",
      ],
    },
  },
  {
    slug: "sf6-cylinder-storage",
    navTitle: "SF6 Cylinder Storage",
    shortTitle: "SF6 Cylinder Storage Solution",
    badge: "Applications · SF6 Cylinder Storage",
    heroTitle: "SF6 Cylinder Storage Solution",
    heroDescription:
      "An organized solution for SF6 cylinder storage and retrieval, making large cylinder inventories easier to manage and individual cylinders easier to find and access.",
    bannerImage:
      "/pics/solutions/sf6-cylinder-storage/sf6-cylinder-storage-solution-banner.webp",
    bannerAlt: "Automated SF6 cylinder storage racks and magnetic retrieval column",
    challenges: {
      heading: "Challenges in SF6 Cylinder Storage",
      intro:
        "Sites that handle large quantities of SF6 need to store many gas cylinders, often containing 40 kg or 50 kg of gas each. As the number of cylinders increases, finding and moving a particular cylinder becomes more difficult, especially when they are stored close together.",
      bulletLead: "Common challenges include:",
      bullets: [
        {
          title: "Crowded Storage Areas",
          description:
            "Large numbers of cylinders take up considerable floor space and can make storage areas difficult to organize.",
        },
        {
          title: "Difficult to Find a Cylinder",
          description:
            "Without clear identification and fixed storage positions, operators may spend considerable time looking for a specific cylinder.",
        },
        {
          title: "Heavy Manual Handling",
          description:
            "Moving 40 kg or 50 kg of gas cylinders by hand requires considerable effort.",
        },
        {
          title: "Difficult Cylinder Retrieval",
          description:
            "To reach one cylinder, workers may need to move several others first, making daily operations slow and inconvenient.",
        },
      ],
      outro:
        "As cylinder inventories grow, manual storage and retrieval become increasingly difficult. An organized storage system can make each cylinder easier to locate and access.",
      image:
        "/pics/solutions/sf6-cylinder-storage/sf6-cylinder-storage-solution-challenges.webp",
      imageWidth: 1600,
      imageHeight: 900,
      imageAlt:
        "Diagram showing SF6 cylinder storage warehouse challenges: crowded floor racks, hard-to-find cylinders, heavy manual lifting, and narrow access aisles",
    },
    integratedSolution: {
      heading: "Integrated Solution for SF6 Cylinder Storage",
      description:
        "Managing large numbers of SF6 cylinders requires more than simply providing storage space. We provide an intelligent cylinder management system that gives each cylinder a fixed storage position and identification label. Operators can select the cylinder they need through the control system, and a magnetic retrieval mechanism brings the selected cylinder out for access. This makes cylinder storage and retrieval easier, reduces manual handling and keeps the storage area organized.",
      image:
        "/pics/solutions/sf6-cylinder-storage/sf6-cylinder-storage-integrated-solution.webp",
      imageWidth: 1600,
      imageHeight: 900,
      imageAlt:
        "Intelligent SF6 cylinder storage warehouse with fixed racks, magnetic retrieval mechanism, cylinder identification, and centralized control terminal",
    },
    applySection: {
      heading: "Apply the Solution",
      items: [
        {
          number: "01",
          shortLabel: "Fixed Storage",
          title: "Fixed Cylinder Storage",
          description:
            "Each cylinder is placed in a designated position, keeping large quantities of SF6 cylinders neatly arranged and easy to manage.",
        },
        {
          number: "02",
          shortLabel: "Magnetic Retrieval",
          title: "Magnetic Cylinder Retrieval",
          description:
            "Operators select the required cylinder through the control system. The magnetic mechanism retrieves the selected cylinder without requiring workers to move surrounding cylinders manually.",
        },
        {
          number: "03",
          shortLabel: "Identification",
          title: "Cylinder Identification",
          description:
            "Each cylinder carries an identification label, allowing operators to identify and locate the required cylinder.",
        },
        {
          number: "04",
          shortLabel: "Central Management",
          title: "Centralized Cylinder Management",
          description:
            "The management system brings cylinder storage and retrieval together in one management system, making daily operations more convenient and organized.",
          relatedModels: ["LT101J", "LK JFP"],
        },
      ],
    },
    onSiteSection: {
      heading: "On-site Application",
      description:
        "The following photographs show field operations from actual projects.",
      photos: [
        {
          src: "/pics/solutions/sf6-cylinder-storage/sf6-cylinder-storage-apply-v2-1.webp",
          alt: "Intelligent SF6 cylinder storage system installed in an operating gas management base 1",
          width: 1400,
          height: 1050,
        },
        {
          src: "/pics/solutions/sf6-cylinder-storage/sf6-cylinder-storage-apply-v2-2.webp",
          alt: "Organized SF6 gas cylinder storage racks and automated handling facility 2",
          width: 1400,
          height: 1050,
        },
        {
          src: "/pics/solutions/sf6-cylinder-storage/sf6-cylinder-storage-apply-v2-3.webp",
          alt: "Automated magnetic retrieval mechanism inside SF6 cylinder storage facility 3",
          width: 1400,
          height: 1050,
        },
        {
          src: "/pics/solutions/sf6-cylinder-storage/sf6-cylinder-storage-apply-v2-4.webp",
          alt: "Centralized SF6 cylinder storage management installation 4",
          width: 1400,
          height: 1050,
        },
      ],
    },
    faqs: [
      {
        question:
          "Q1. How does the smart cylinder management system improve cylinder storage?",
        answer:
          "The system assigns each cylinder a fixed storage position and identification label. Instead of placing cylinders wherever space is available, operators can manage them in an organized storage arrangement and locate individual cylinders more easily.",
      },
      {
        question: "Q2. How does the system retrieve a specific cylinder?",
        answer:
          "Operators select the required cylinder through the control system. The magnetic retrieval mechanism then brings the selected cylinder out of its storage position.",
      },
      {
        question: "Q3. How many SF6 cylinders can the system store?",
        answer:
          "The listed smart cylinder management system has a stated storage capacity of 300 cylinders. The final configuration should be confirmed according to the cylinder specifications and project requirements.",
      },
      {
        question: "Q4. Does the system reduce manual cylinder handling?",
        answer:
          "Yes. Operators no longer need to move surrounding cylinders to reach the one they need. The system makes cylinder retrieval easier and reduces repetitive manual handling.",
      },
    ],
    cta: {
      heading: "Discuss Your SF6 Cylinder Storage Project",
      description:
        "Share your cylinder inventory capacity, warehouse dimensions and management requirements with our team. We can review the site conditions and discuss a suitable equipment configuration.",
      email: "sales@sf6solution.com",
    },
    seo: {
      title: "SF6 Cylinder Storage Solution | Intelligent Magnetic Retrieval & Management",
      description:
        "An organized intelligent SF6 cylinder storage and magnetic retrieval solution for up to 300 cylinders, with fixed positions, identification labels and centralized control.",
      keywords: [
        "SF6 cylinder storage solution",
        "smart SF6 cylinder management",
        "magnetic cylinder retrieval",
        "SF6 warehouse management",
        "SF6 gas cylinder inventory",
      ],
    },
  },
  {
    slug: "hydropower-substations",
    navTitle: "Hydropower Substations",
    shortTitle: "Hydropower Substations Solution",
    badge: "Applications · Hydropower Substations",
    heroTitle: "SF6 Solutions for Hydropower Substations",
    heroDescription:
      "A practical SF6 solution for hydropower substations and underground or humid switchyards, covering monitoring, leak detection and gas handling in demanding site conditions.",
    bannerImage:
      "/pics/solutions/hydropower-substations/hydropower-substations-solution-banner.webp",
    bannerAlt:
      "Hydropower substation and mountain valley GIS switchyard SF6 gas management solution",
    challenges: {
      heading: "Challenges in Hydropower Substation Applications",
      intro:
        "Hydropower facilities often place switchgear and GIS equipment in mountainous locations, river valleys or underground caverns where layout space, access routes and ambient conditions are closely tied to power generation operations.",
      bulletLead:
        "However, operating GIS equipment and carrying out SF6-related work in hydropower environments introduces specific challenges for gas management:",
      bullets: [
        {
          title: "Humidity & Condensation",
          description:
            "Proximity to water, underground caverns and seasonal temperature shifts can lead to high humidity and condensation, increasing moisture ingress and corrosion risks.",
        },
        {
          title: "Confined Spaces & Low-Lying Accumulation",
          description:
            "Sub-surface powerhouses, rock caverns and lower galleries often have limited natural ventilation. Because SF6 is heavier than air, leaked gas can accumulate in low areas and create an asphyxiation risk.",
        },
        {
          title: "Access & Terrain Constraints",
          description:
            "Steep terrain, narrow tunnels, multi-level layouts and tight equipment clearances can complicate moving recovery units, cylinders and hoses to the work area.",
        },
        {
          title: "Maintenance Scheduling & Lifecycle Cost",
          description:
            "Outage windows are often coordinated with generation schedules and water conditions, while ventilation, dehumidification and emissions compliance add to ongoing operating costs.",
        },
        {
          title: "Environmental & Emissions Compliance",
          description:
            "Growing scrutiny on high-GWP emissions and lifecycle reporting requires disciplined leak control, accurate gas accounting and proper handling of recovered or degraded gas.",
        },
      ],
      outro:
        "Maintenance work presents further challenges. Recovery units, gas cylinders and connecting hoses must be transported into the station or cavern and positioned near the GIS compartments. Restricted access routes, limited floor space and equipment clearances can make gas recovery and refilling operations more difficult.",
      image:
        "/pics/solutions/hydropower-substations/hydropower-substations-solution-challenges.webp",
      imageWidth: 1600,
      imageHeight: 900,
      imageAlt:
        "Infographic showing hydropower substation SF6 challenges including humidity, confined caverns, steep terrain access, scheduling and emissions compliance",
    },
    integratedSolution: {
      heading: "Integrated Solution for Hydropower Substation",
      description:
        "Hydropower facilities benefit from a coordinated SF6 management approach rather than isolated tools. We provide a solution that integrates room monitoring, leak inspection, gas recovery, analysis and storage to match station conditions and maintenance workflows.",
      image:
        "/pics/solutions/hydropower-substations/integrated-hydropower-substation-solution.webp",
      imageWidth: 1600,
      imageHeight: 533,
      imageAlt:
        "Integrated 5-station SF6 gas management architecture for hydropower substations covering room monitoring, leak inspection, gas analysis, handling and storage",
    },
    applySection: {
      heading: "Apply the Solution",
      items: [
        {
          number: "01",
          shortLabel: "Room Monitor",
          title: "Room Monitor Control",
          description:
            "A fixed SF6 monitoring system measures gas concentration at selected locations across the hydropower switchgear room, gallery or cavern. The control unit receives sensor signals and provides monitoring information and alarms for personnel on site.",
          applicableEquipment:
            "Fixed SF6 gas leakage online monitoring system (control unit, sensors and alarm unit).",
          relatedModels: ["LL34"],
        },
        {
          number: "02",
          shortLabel: "Leak Inspection",
          title: "Leak Inspection",
          description:
            "Leakage checks are carried out around GIS valves, joints, flanges and gas connections. Portable detectors help technicians locate suspected leakage points, while online detection equipment can be used where continuous monitoring is required.",
          applicableEquipment:
            "LL32 SF6 infrared leak detector and online monitoring/detection system.",
          relatedModels: ["LL32"],
        },
        {
          number: "03",
          shortLabel: "Gas Analysis",
          title: "SF6 Gas Analysis",
          description:
            "Gas analysis helps assess recovered or in-service SF6 before reuse or further treatment. The required measurements depend on the applicable gas-quality criteria and intended use.",
          applicableEquipment:
            "LA913 SF6 gas analyzer with pump-back system and diagnostic instruments.",
          relatedModels: ["LA913"],
        },
        {
          number: "04",
          shortLabel: "Gas Handling",
          title: "SF6 Gas Handling",
          description:
            "During hydropower substation commissioning, servicing or maintenance, suitable SF6 handling equipment transfers SF6 gas from the gas compartment into storage cylinders or tanks. Equipment selection depends on gas quantity, pressure, site access and available space.",
          applicableEquipment:
            "LR051 compact SF6 service unit and recovery/handling cart.",
          relatedModels: ["LR051"],
        },
        {
          number: "05",
          shortLabel: "Gas Storage",
          title: "SF6 Gas Storage",
          description:
            "Following recovery, SF6 is transferred to suitable cylinders or storage tanks. Weighing equipment helps record the quantity of recovered gas and manage subsequent storage, treatment or reuse.",
          applicableEquipment:
            "SF6 storage cylinders, cylinder racks, buffer tanks and weighing accessories.",
          relatedModels: ["LF-JFC", "LK JFP"],
        },
      ],
    },
    onSiteSection: {
      heading: "On-site Application",
      description:
        "The following photographs show field operations from actual hydropower substation projects.",
      photos: [
        {
          src: "/pics/solutions/hydropower-substations/hydropower-substations-solution-apply-1.webp",
          alt: "Hydropower substation SF6 gas handling field operation 1",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/hydropower-substations/hydropower-substations-solution-apply-2.webp",
          alt: "Hydropower substation SF6 gas handling field operation 2",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/hydropower-substations/hydropower-substations-solution-apply-3.webp",
          alt: "Hydropower substation SF6 gas handling field operation 3",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/hydropower-substations/hydropower-substations-solution-apply-4.webp",
          alt: "Hydropower substation SF6 gas handling field operation 4",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/hydropower-substations/hydropower-substations-solution-apply-5.webp",
          alt: "Hydropower substation SF6 gas handling field operation 5",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/hydropower-substations/hydropower-substations-solution-apply-6.webp",
          alt: "Hydropower substation SF6 gas handling field operation 6",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/hydropower-substations/hydropower-substations-solution-apply-7.webp",
          alt: "Hydropower substation SF6 gas handling field operation 7",
          width: 1200,
          height: 900,
        },
        {
          src: "/pics/solutions/hydropower-substations/hydropower-substations-solution-apply-8.webp",
          alt: "Hydropower substation SF6 gas handling field operation 8",
          width: 1200,
          height: 900,
        },
      ],
    },
    faqs: [
      {
        question:
          "Q1. Why is moisture and humidity control especially important in hydropower SF6 equipment?",
        answer:
          "High ambient humidity and temperature fluctuations—common near rivers, reservoirs and underground caverns—can increase condensation and moisture risks if seals or gas handling practices are not properly controlled. Routine analysis with instruments such as the LA913 SF6 gas analyzer helps check gas quality and moisture levels before equipment is returned to service.",
      },
      {
        question:
          "Q2. What makes gas handling more challenging in underground or mountainous hydropower stations?",
        answer:
          "Tight tunnels, multi-level walkways, limited crane or vehicle access, and compact switchgear rooms can restrict how easily heavy equipment and gas cylinders are moved into position. Compact units like the LR051 SF6 service unit, along with careful hose and cylinder routing, help simplify work in space-constrained stations.",
      },
      {
        question:
          "Q3. Does fixed SF6 room monitoring also detect oxygen deficiency?",
        answer:
          "Not necessarily. An SF6 monitoring system measures SF6 concentration in the monitored area. It does not measure oxygen concentration unless oxygen sensors are also included. Where oxygen deficiency monitoring is required, a separate oxygen detection system should be specified.",
      },
      {
        question:
          "Q4. Can SF6 management equipment be added to an existing hydropower substation?",
        answer:
          "Yes. Existing facilities can be assessed for additional monitoring and gas-handling equipment. The assessment considers the GIS room or cavern layout, available installation space, access routes, humidity and ventilation conditions, existing monitoring arrangements and gas-handling requirements. Equipment selection and installation positions are then determined according to the site conditions.",
      },
    ],
    cta: {
      heading: "Discuss Your Hydropower Substation Project",
      description:
        "Share your GIS layout, monitoring objectives and gas-handling requirements with our team. We can review the site conditions and discuss a suitable equipment configuration.",
      email: "sales@sf6solution.com",
    },
    seo: {
      title: "SF6 Solutions for Hydropower Substations | Monitoring, Leak Detection & Gas Handling",
      description:
        "A practical SF6 solution for hydropower substations and underground or humid switchyards covering room monitor control, leak inspection, gas analysis, gas handling and storage.",
      keywords: [
        "hydropower substation SF6 solution",
        "hydropower plant GIS gas handling",
        "humid switchyard SF6 monitoring",
        "underground cavern SF6 recovery",
        "SF6 leak detection hydropower",
      ],
    },
  },
];

export function getByNeedSolution(slug: ByNeedSlug): ByNeedSolution {
  const found = byNeedSolutions.find((item) => item.slug === slug);
  if (!found) {
    throw new Error(`Unknown By Need solution slug: ${slug}`);
  }
  return found;
}
