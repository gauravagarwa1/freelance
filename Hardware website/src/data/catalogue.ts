export interface CategoryItemSpec {
  name: string;
  spec: string;
  finish: string;
  supply: string;
}

export interface HardwareCategory {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image: string;
  skuCount: string;
  tags: string[];
  popularItems: CategoryItemSpec[];
}

export interface ShowcaseProduct {
  id: string;
  title: string;
  category: string;
  categoryId: string;
  image: string;
}

export interface KpiStat {
  id: string;
  numericTarget?: number;
  suffix?: string;
  displayText?: string;
  label: string;
  sublabel: string;
}

export interface ValueProp {
  id: string;
  title: string;
  description: string;
  highlight: string;
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
  metric: string;
  detail: string;
}

export const TICKER_ITEMS = [
  "Architectural Hardware · Window Frames · False Ceiling Systems in Guwahati",
  "Wholesale & Retail Rates",
  "Contractor & Bulk Supply",
  "Mon–Sat 9:00 AM – 7:00 PM · Estd. 2014",
  "Call: +91 92070 16976 · WhatsApp Support: +91 76700 16976",
];

export const CATEGORY_MARQUEE_ITEMS = [
  "Aluminium Window Frames",
  "False Ceiling GI Grids & Gypsum",
  "Soft-Close Channels",
  "Hydraulic Hinges",
  "Mortice Handle Sets",
  "Modular Kitchen Fittings",
  "Sanitary & Bath Fittings",
  "Power Tools & Fasteners",
  "WPC Louvers & Profiles",
  "Waterproofing & Adhesives",
];

export const PRODUCT_SHOWCASE_STRIP: ShowcaseProduct[] = [
  {
    id: "window-frames",
    title: "Aluminium Window Sections & Stays",
    category: "Window Frames",
    categoryId: "window-frame-systems",
    image: "/images/window-frames.jpg",
  },
  {
    id: "false-ceiling",
    title: "GI Ceiling Grid, Gypsum & WPC",
    category: "False Ceiling",
    categoryId: "false-ceiling-systems",
    image: "/images/false-ceiling.jpg",
  },
  {
    id: "telescopic-channel",
    title: "Telescopic SS Soft-Close Channel",
    category: "Channels & Slides",
    categoryId: "channels-drawer-slides",
    image: "/images/soft-close-channels.jpg",
  },
  {
    id: "hydraulic-hinges",
    title: "Hydraulic Auto Hinges",
    category: "Hinges & Closers",
    categoryId: "hinges-door-closers",
    image: "/images/hydraulic-hinges.jpg",
  },
  {
    id: "mortice-handle",
    title: "Mortice Handle Set",
    category: "Locks & Handles",
    categoryId: "locks-handles-security",
    image: "/images/mortice-handles.jpg",
  },
  {
    id: "magic-corner",
    title: "Kitchen Magic Corner",
    category: "Modular Kitchen",
    categoryId: "modular-kitchen-fittings",
    image: "/images/kitchen-fittings.jpg",
  },
  {
    id: "cpvc-plumbing",
    title: "CPVC & Plumbing Fittings",
    category: "Plumbing & Bath",
    categoryId: "plumbing-sanitaryware",
    image: "/images/plumbing-sanitary.jpg",
  },
  {
    id: "arch-profiles",
    title: "Architectural Profiles",
    category: "Profiles & Skirting",
    categoryId: "architectural-profiles",
    image: "/images/aluminium-profiles.jpg",
  },
  {
    id: "cordless-drill",
    title: "Power Tools & Fasteners",
    category: "Tools & Adhesives",
    categoryId: "power-tools-fasteners",
    image: "/images/power-tools-fasteners.jpg",
  },
];

export const VALUE_PROPS: ValueProp[] = [
  {
    id: "rates",
    title: "Transparent Wholesale & Retail Rates",
    description:
      "Clear contractor slab pricing and single-piece retail rates with itemized GST billing and zero hidden charges.",
    highlight: "Bulk Carton & Retail Rates",
  },
  {
    id: "stock",
    title: "Deep Ready Stock in Ulubari",
    description:
      "Over 2,000 high-velocity SKUs stocked on Dr. B.K. Kakati Road so carpenters and site supervisors never wait on backorders.",
    highlight: "Ready Counter Pickup",
  },
  {
    id: "genuine",
    title: "Genuine Branded Quality",
    description:
      "Tested soft-close hydraulics, 304-grade stainless steel, heavy brass cylinders, and original manufacturer warranties.",
    highlight: "Verified Specifications",
  },
];

export const KPI_STATS: KpiStat[] = [
  {
    id: "products",
    numericTarget: 2000,
    suffix: "+",
    label: "Products in Range",
    sublabel: "Architectural & site SKUs",
  },
  {
    id: "categories",
    numericTarget: 12,
    suffix: "+",
    label: "Hardware Categories",
    sublabel: "Cabinet, door, kitchen & plumbing",
  },
  {
    id: "pricing",
    displayText: "Wholesale & Retail",
    label: "Transparent Trade Pricing",
    sublabel: "Upfront itemized quotes, no hidden fees",
  },
  {
    id: "dispatch",
    displayText: "Same-Day",
    label: "Guwahati Dispatch",
    sublabel: "Rapid order prep from Ulubari",
  },
];

export const HARDWARE_CATEGORIES: HardwareCategory[] = [
  {
    id: "window-frame-systems",
    title: "Window Frame Systems & Hardware",
    shortTitle: "Window Frames",
    subtitle: "2/3-track aluminium & uPVC sections, friction stays, rollers & locks",
    description:
      "Complete sliding and casement window frame hardware: Domal/slim aluminium window sections, SS 304 friction stays, heavy-duty rollers, espagnolette multi-point handles, and EPDM weather gaskets.",
    image: "/images/window-frames.jpg",
    skuCount: "260+ SKUs",
    tags: ["Aluminium Sections", "Friction Stays", "Rollers & Locks"],
    popularItems: [
      {
        name: "2-Track & 3-Track Sliding Window Sections",
        spec: "12 ft / 3.66m lengths · Heavy gauge Domal/slim",
        finish: "Champagne / Matte Black / Ivory / Anodized",
        supply: "Bundle & Project Lot",
      },
      {
        name: "SS 304 Casement Friction Stay Hinges",
        spec: "8\" to 24\" sizes · 4-bar heavy load",
        finish: "Brushed Stainless Steel",
        supply: "Pair & Carton",
      },
      {
        name: "Multi-Point Espagnolette Window Handle & Rollers",
        spec: "Double nylon bearing rollers + touch/crecent locks",
        finish: "Powder Coated Black / White / Bronze",
        supply: "Box & Retail",
      },
    ],
  },
  {
    id: "false-ceiling-systems",
    title: "False Ceiling Grids, Gypsum & Panels",
    shortTitle: "False Ceiling",
    subtitle: "GI perimeter/T-grid channels, gypsum boards, WPC/PVC louvers & anchors",
    description:
      "Full false ceiling framing and finishing materials for homes, offices, and showrooms: galvanized GI ceiling/perimeter channels, main & cross T-grids, moisture-resistant gypsum boards, WPC ceiling louvers, and drywall fasteners.",
    image: "/images/false-ceiling.jpg",
    skuCount: "230+ SKUs",
    tags: ["GI Channels & T-Grid", "Gypsum Boards", "WPC / PVC Louvers"],
    popularItems: [
      {
        name: "GI Ceiling Section, Intermediate & Perimeter L-Patta",
        spec: "0.45mm / 0.55mm galvanized steel · 12 ft",
        finish: "Hot-Dip Galvanized Zinc",
        supply: "Bundle & Site Bulk",
      },
      {
        name: "Main Tee, Cross Tee & Mineral/Gypsum Ceiling Tiles",
        spec: "2x2 ft acoustic & 12.5mm gypsum boards",
        finish: "Crisp White / Moisture-Guard",
        supply: "Sheet & Box Lot",
      },
      {
        name: "Fluted WPC / PVC Ceiling Panels & Drywall Anchors",
        spec: "SoFFit & louver panels + black gypsum screws & butterfly clips",
        finish: "Teak / Walnut / Charcoal",
        supply: "Project & Retail",
      },
    ],
  },
  {
    id: "channels-drawer-slides",
    title: "Channels & Drawer Slides",
    shortTitle: "Channels & Slides",
    subtitle: "Telescopic soft-close, tandem & slim boxes",
    description:
      "Smooth ball-bearing telescopic slides, heavy-duty zinc channels, push-to-open runners, and slim tandem drawer systems built for quiet everyday load.",
    image: "/images/soft-close-channels.jpg",
    skuCount: "240+ SKUs",
    tags: ["Telescopic Soft-Close", "Tandem Boxes", "Heavy-Duty 45kg"],
    popularItems: [
      {
        name: "3-Fold SS Soft-Close Telescopic Channel",
        spec: "12\" to 24\" · 45 kg load",
        finish: "Brushed SS / Black",
        supply: "Box & Retail",
      },
      {
        name: "Slim Tandem Drawer Box System",
        spec: "450mm / 500mm · Synchronized",
        finish: "Anthracite / White",
        supply: "Wholesale Sets",
      },
      {
        name: "Undermount Concealed Soft-Close Slide",
        spec: "Full extension · 3D clip",
        finish: "Zinc Galvanized",
        supply: "Contractor Pack",
      },
    ],
  },
  {
    id: "hinges-door-closers",
    title: "Hinges & Door Closers",
    shortTitle: "Hinges & Closers",
    subtitle: "Hydraulic clip-on hinges, concealed hinges, heavy-duty door closers",
    description:
      "3D adjustable clip-on hydraulic hinges (0, 8, 16 crank), thick-door & blind-corner hinges, and hydraulic overhead door closers for residential and commercial doors.",
    image: "/images/hydraulic-hinges.jpg",
    skuCount: "190+ SKUs",
    tags: ["3D Clip-On", "Hydraulic Soft-Close", "EN-3 / EN-4 Closers"],
    popularItems: [
      {
        name: "3D Clip-On Hydraulic Auto Hinge",
        spec: "0 / 8 / 16 Crank · 110°",
        finish: "Nickel Plated / SS 304",
        supply: "Pair & Carton",
      },
      {
        name: "165° Pie & Blind Corner Hinge",
        spec: "Heavy-arm soft-close",
        finish: "Satin Nickel",
        supply: "Ready Stock",
      },
      {
        name: "Hydraulic Overhead Door Closer",
        spec: "40–80 kg door weight · Dual valve",
        finish: "Silver / Antique Bronze",
        supply: "Box & Retail",
      },
    ],
  },
  {
    id: "modular-kitchen-fittings",
    title: "Modular Kitchen Fittings",
    shortTitle: "Modular Kitchen",
    subtitle: "Tandem baskets, pantry pull-outs, magic corners, dish racks",
    description:
      "Complete modular kitchen storage engineering in SS 304 and coated steel: tall pantry units, blind magic corners, bottle pull-outs, cutlery organizers, and rolling shutters.",
    image: "/images/kitchen-fittings.jpg",
    skuCount: "310+ SKUs",
    tags: ["Magic Corners", "Pantry Pull-Outs", "SS 304 Baskets"],
    popularItems: [
      {
        name: "SS 304 Magic Corner Pull-Out Unit",
        spec: "Left/Right · Soft-close frame",
        finish: "Chrome / Anthracite",
        supply: "Full Kit",
      },
      {
        name: "Tall Pantry 6-Layer Basket System",
        spec: "450mm / 600mm cabinet",
        finish: "SS 304 Wire / Glass",
        supply: "Wholesale & Retail",
      },
      {
        name: "Overhead Dish Rack & Cutlery Tray",
        spec: "600mm–900mm modular sizes",
        finish: "SS 304 / Matte Grey",
        supply: "Ready Stock",
      },
    ],
  },
  {
    id: "locks-handles-security",
    title: "Locks, Handles & Security",
    shortTitle: "Locks & Handles",
    subtitle: "Mortice sets, tubular locks, smart locks, brass cylinders",
    description:
      "Architectural lever mortice handle sets, heavy brass 60mm/70mm pin-tumbler cylinders, tower bolts, digital smart locks, and main-door security hardware.",
    image: "/images/mortice-handles.jpg",
    skuCount: "380+ SKUs",
    tags: ["Mortice Sets", "Smart Locks", "Brass Cylinders"],
    popularItems: [
      {
        name: "Architectural Mortice Handle & Lock Set",
        spec: "240mm / 8\" body · 3-lever & euro",
        finish: "Antique Bronze / Rose Gold / Black",
        supply: "Box & Retail",
      },
      {
        name: "Solid Brass Euro-Profile Cylinder",
        spec: "60mm / 70mm · Dimple key",
        finish: "Satin Brass / Nickel",
        supply: "Bulk & Single",
      },
      {
        name: "Biometric & PIN Smart Door Lock",
        spec: "Fingerprint + RFID + Mechanical key",
        finish: "Matte Black / Champagne",
        supply: "Showroom Demo",
      },
    ],
  },
  {
    id: "architectural-profiles",
    title: "Architectural Profiles & Skirting",
    shortTitle: "Profiles & Skirting",
    subtitle: "G, J, T, C-Gola aluminium profiles, SS strips",
    description:
      "Handleless wardrobe and kitchen G-profile, J-profile, and C-Gola aluminium sections, LED diffuser channels, T-patta inlays, and brushed SS decorative trims.",
    image: "/images/aluminium-profiles.jpg",
    skuCount: "220+ SKUs",
    tags: ["G & J Profiles", "C-Gola Handles", "SS T-Patta"],
    popularItems: [
      {
        name: "Aluminium G & J Edge Profile",
        spec: "10 ft / 3m lengths · 18mm & 19mm board",
        finish: "Brushed Gold / Rose / Black",
        supply: "Bundle & Cut-Length",
      },
      {
        name: "C-Gola Handleless Kitchen Channel",
        spec: "L & C sections with end caps",
        finish: "Champagne / Matte Black",
        supply: "Contractor Supply",
      },
      {
        name: "SS 304 T-Patta & U-Strip Inlays",
        spec: "6mm to 25mm widths · PVD finish",
        finish: "Mirror Gold / Brushed Bronze",
        supply: "Ready Stock",
      },
    ],
  },
  {
    id: "plumbing-sanitaryware",
    title: "Plumbing, Sanitaryware & Pipes",
    shortTitle: "Plumbing & Bath",
    subtitle: "CPVC/UPVC pipes, bath fittings, valves",
    description:
      "Complete residential and project plumbing essentials: CPVC & UPVC pressure pipes, brass ball valves, angle cocks, single-lever bath mixers, and floor traps.",
    image: "/images/plumbing-sanitary.jpg",
    skuCount: "280+ SKUs",
    tags: ["CPVC / UPVC", "Bath Mixers", "Brass Valves"],
    popularItems: [
      {
        name: "CPVC & UPVC Pipes & Elbows",
        spec: "1/2\" to 4\" SDR-11 / Schedule 40",
        finish: "ISI Certified Grade",
        supply: "Project & Retail",
      },
      {
        name: "Single-Lever Diverter & Basin Mixer",
        spec: "Heavy brass body · Ceramic cartridge",
        finish: "Mirror Chrome / Matte Black",
        supply: "Showroom & Bulk",
      },
      {
        name: "SS Cockroach-Trap Floor Drains & Valves",
        spec: "4\" / 5\" heavy gauge SS 304",
        finish: "Satin Steel",
        supply: "Carton & Retail",
      },
    ],
  },
  {
    id: "power-tools-fasteners",
    title: "Power Tools, Fasteners & Adhesives",
    shortTitle: "Tools & Fasteners",
    subtitle: "Drills, cutters, screws, wood & construction adhesives",
    description:
      "Contractor-grade rotary drills, marble cutters, jigsaw blades, black gypsum & SS wood screws, anchor bolts, and fast-setting PVA / polyurethane wood adhesives.",
    image: "/images/power-tools-fasteners.jpg",
    skuCount: "260+ SKUs",
    tags: ["Rotary Drills", "SS & Gypsum Screws", "Wood Adhesives"],
    popularItems: [
      {
        name: "Cordless & Hammer Drill Drivers",
        spec: "10mm / 13mm chuck · Variable speed",
        finish: "Pro Contractor Grade",
        supply: "Unit & Accessories",
      },
      {
        name: "CSK Wood, Gypsum & Anchor Fasteners",
        spec: "Full box quantities (all gauges)",
        finish: "SS / Zinc / Black Phosphate",
        supply: "Wholesale Box",
      },
      {
        name: "Waterproof Wood & Laminate Adhesives",
        spec: "1 kg to 50 kg drums",
        finish: "D3 / Heatproof Grade",
        supply: "Site Bulk & Retail",
      },
    ],
  },
  {
    id: "paints-waterproofing",
    title: "Paints, Waterproofing & General Hardware",
    shortTitle: "Paints & Sealants",
    subtitle: "Primers, sealants, architectural fittings",
    description:
      "Damp-proof primers, neutral silicone weather sealants, epoxy grouts, false ceiling GI channels, SS railing brackets, and everyday site hardware.",
    image: "/images/paints-sealants.jpg",
    skuCount: "180+ SKUs",
    tags: ["Waterproofing", "Silicone Sealants", "Ceiling & SS Brackets"],
    popularItems: [
      {
        name: "Exterior & Roof Waterproofing Coatings",
        spec: "1L / 4L / 20L pails · Monsoon shield",
        finish: "Elastomeric White / Grey",
        supply: "Ready Stock",
      },
      {
        name: "Neutral Silicone & PU Sealant Tubes",
        spec: "280ml / 300ml cartridges + guns",
        finish: "Clear / White / Black",
        supply: "Box & Single",
      },
      {
        name: "SS Railing Holders & False Ceiling Channels",
        spec: "SS 304 brackets, GI perimeter & rods",
        finish: "Satin / Mill Finish",
        supply: "Contractor Bulk",
      },
    ],
  },
];

export const ADVANTAGE_ITEMS: AdvantageItem[] = [
  {
    number: "01",
    title: "Wholesale & Retail Pricing for Contractors & Homeowners",
    description:
      "Transparent tier pricing whether you are fitting out a single apartment kitchen or procuring hardware cartons for a multi-storey site.",
    metric: "Wholesale + Retail Counter",
    detail:
      "Direct sourcing across top hardware lines keeps project BOQs within budget without sacrificing metallurgy or finish.",
  },
  {
    number: "02",
    title: "Prime Location on Dr. B.K. Kakati Road, Ulubari",
    description:
      "Conveniently situated opposite Guru Nanak School in the Ulubari / Sarabhati hardware cluster for quick counter pickups and sample checks.",
    metric: "Opposite Guru Nanak School",
    detail:
      "Easy vehicle access for carpenters, site supervisors, and architects traveling from GS Road, Beltola, Six Mile, or Fancy Bazar.",
  },
  {
    number: "03",
    title: "2000+ SKUs Under One Roof",
    description:
      "Source hinges, channels, mortice handles, kitchen baskets, aluminium profiles, plumbing fittings, fasteners, and sealants in one consolidated bill.",
    metric: "12+ Core Categories",
    detail:
      "Eliminate split vendor trips across town—match handle, hinge, and profile finishes side-by-side at our counter.",
  },
  {
    number: "04",
    title: "Fast Bulk Orders & Site Delivery Across Guwahati",
    description:
      "Same-day order packing from ready Ulubari stock with coordinated local dispatch to project sites across Guwahati and nearby Assam hubs.",
    metric: "Same-Day Guwahati Prep",
    detail:
      "Send your carpenter's list or BOQ on WhatsApp for rapid rate confirmation and scheduled site drop-off.",
  },
];
