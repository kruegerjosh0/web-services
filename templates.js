// ============================================================
// templates.js — Distinct Industry Layout Presets & Definitions
// WashCo Web · Safe standalone module (no Firestore writes)
// ============================================================

export const FONT_GROUPS = [
  {
    label: "Clean Sans",
    fonts: ["Inter", "Plus Jakarta Sans", "DM Sans", "Outfit", "Manrope", "Work Sans", "Rubik", "Poppins"]
  },
  {
    label: "Bold / Trade",
    fonts: ["Barlow Condensed", "Oswald", "Montserrat", "Anton", "Bebas Neue", "Space Grotesk"]
  },
  {
    label: "Editorial / Serif",
    fonts: ["Playfair Display", "Merriweather", "Lora", "Cormorant Garamond"]
  },
  {
    label: "Numbers / Tech",
    fonts: ["Barlow", "JetBrains Mono"]
  }
];

export const FONT_MAP = {
  // Clean Sans
  "Inter": "Inter:wght@400;500;600;700;800",
  "Plus Jakarta Sans": "Plus+Jakarta+Sans:wght@400;500;600;700;800",
  "DM Sans": "DM+Sans:wght@400;500;600;700",
  "Outfit": "Outfit:wght@400;500;600;700;800",
  "Manrope": "Manrope:wght@400;500;600;700;800",
  "Work Sans": "Work+Sans:wght@400;500;600;700;800",
  "Rubik": "Rubik:wght@400;500;600;700;800",
  "Poppins": "Poppins:wght@400;500;600;700;800",
  // Bold / Trade
  "Barlow Condensed": "Barlow+Condensed:wght@500;600;700;800",
  "Oswald": "Oswald:wght@400;500;600;700",
  "Montserrat": "Montserrat:wght@400;500;600;700;800",
  "Anton": "Anton:wght@400",
  "Bebas Neue": "Bebas+Neue:wght@400",
  "Space Grotesk": "Space+Grotesk:wght@400;500;600;700",
  // Editorial / Serif
  "Playfair Display": "Playfair+Display:ital,wght@0,500;0,700;0,800;1,500",
  "Merriweather": "Merriweather:wght@400;700;900",
  "Lora": "Lora:wght@400;500;600;700",
  "Cormorant Garamond": "Cormorant+Garamond:wght@400;500;600;700",
  // Numbers / Tech
  "Barlow": "Barlow:wght@400;500;600;700;800",
  "JetBrains Mono": "JetBrains+Mono:wght@400;500;600;700"
};

export const DEMO_ALIAS_MAP = {
  auto: "detailing",
  "auto-detailing": "detailing",
  beauty: "salon",
  carpentry: "handyman",
  lawn: "landscaping",
  agency: "washco-web",
  studio: "washco-web",
  "studio-slate": "washco-web",
  "web-services": "washco-web",
  // Legacy & style-name aliases for backwards compatibility
  "trade-bold": "plumbing",
  "dispatch-light": "plumbing",
  "earth-organic": "landscaping",
  "earth-editorial": "landscaping",
  "heavy-slate": "roofing",
  "heavy-storm": "roofing",
  "industrial-grid": "handyman",
  "craft-workshop": "handyman",
  "chrome-sleek": "detailing",
  "chrome-obsidian": "detailing",
  "salon-soft": "salon",
  "boutique-editorial": "salon",
  "craft-block": "painting",
  "craft-architectural": "painting",
  // Removed repetitive presets mapped safely to nearest active layout
  electrical: "handyman",
  "voltage-sharp": "handyman",
  "voltage-industrial": "handyman",
  hvac: "plumbing",
  "climate-split": "plumbing",
  "climate-corporate": "plumbing",
  cleaning: "roofing",
  "modern-clean": "roofing",
  "airy-clean": "roofing"
};

// Short dropdown labels ONLY (no fake company names inside menus)
export const SHOWROOM_DROPDOWN_LABELS = {
  plumbing: "Plumbing — Emergency Dispatch",
  roofing: "Roofing — Photo Showcase",
  painting: "Painting — Portfolio & Quote",
  handyman: "Handyman — Punchlist Grid",
  landscaping: "Landscaping — Seasonal Split",
  detailing: "Auto Detailing — Dark Hero",
  salon: "Salon / Beauty — Editorial Light",
  "washco-web": "WashCo Web — Agency Hub"
};

// Selectable carousel / multi-card gallery styles
export const GALLERY_STYLE_OPTIONS = [
  { id: "coverflow", label: "Coverflow / Depth Carousel" },
  { id: "two-up", label: "2-Up Spotlight Carousel" },
  { id: "orbit", label: "Infinite Rounded Orbit" },
  { id: "deck", label: "Stacked Card Deck" },
  { id: "before-after", label: "Before / After Split Slider" }
];

// ============================================================
// 7 DISTINCT TRADE TEMPLATES + 1 AGENCY STUDIO TEMPLATE (8)
// Each preset defines its own polarity, hero architecture,
// service layout, gallery layout, shape language, typography,
// section ordering, and purpose-built industry module.
// ============================================================
export const DEMO_TRADE_PRESETS = {
  plumbing: {
    slug: "plumbing",
    category: "mechanical",
    label: "Plumbing",
    layoutStyle: "dispatch-light",
    domain: "badgerpipedrain.com",
    bizName: "Badger Pipe & Drain Co.",
    tagline: "Licensed Local Plumbers · 24/7 Emergency Dispatch",

    // Crisp Light Surface Polarity
    themeMode: "light",
    bgColor: "#f3f6fa",
    surfaceColor: "#ffffff",
    surfaceAltColor: "#e6eef6",
    textColor: "#0f172a",
    mutedColor: "#475569",
    borderColor: "#cbd5e1",
    primaryColor: "#0284c7",
    accentColor: "#ea580c",

    // Distinct Architecture
    heroArch: "sticky-dispatch",
    serviceArch: "stacked-rows",
    galleryArch: "uniform-grid",
    reviewsArch: "badge-rows",
    mobileNavStyle: "slide-right",
    shapeLanguage: "sharp-clean",
    radius: "4px",
    cardRadius: "4px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    brandFont: "Inter",
    headingFont: "Barlow Condensed",
    bodyFont: "Inter",
    numFont: "Inter",
    sectionOrder: ["hero", "industryModule", "services", "gallery", "reviews", "faq", "estimate"],

    dispatchBar: {
      badge: "24/7 LIVE DISPATCH",
      text: "Active leak, burst pipe, or no hot water? Trucks rolling across the metro now.",
      cta: "Call Dispatch: (262) 555-0194"
    },

    heroWhite: "Fast Leaks Fixed.",
    heroYellow: "Clean Work Guaranteed.",
    heroDesc: "Licensed residential and commercial plumbing, water heaters, drain cleaning, and leak detection with upfront flat-rate pricing before we turn a wrench.",
    primaryCtaLabel: "Dispatch Emergency Plumber",
    heroBg: "https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1600",
    secondaryCtaLabel: "Request Flat-Rate Quote",
    proof: [
      { value: "24/7", label: "Emergency Dispatch" },
      { value: "4.9 / 5", label: "210+ Local Reviews" },
      { value: "Flat-Rate", label: "Upfront Written Quotes" }
    ],

    industryModule: {
      type: "emergency-picker",
      eyebrow: "24/7 Emergency Quick-Picker",
      heading: "What issue can we solve right now?",
      sub: "Tap your plumbing emergency to pre-fill your quote or jump straight to priority dispatch.",
      items: [
        { id: "leak", icon: "droplet", label: "Active Leak / Burst Pipe", eta: "60–90 min ETA", note: "Emergency water leak or burst pipe — need fast shutoff & repair." },
        { id: "water-heater", icon: "flame", label: "No Hot Water / Heater Out", eta: "Same-day install", note: "Water heater out or leaking — need tank or tankless quote." },
        { id: "drain", icon: "pipe", label: "Main Sewer or Drain Clog", eta: "Hydro-jet ready", note: "Backed-up drain or main sewer line clog needing camera/clearing." },
        { id: "sump", icon: "home", label: "Sump Pump / Basement Water", eta: "Priority route", note: "Sump pump failure or backup battery check requested." }
      ]
    },

    services: [
      { title: "Leak Detection & Pipe Repair", icon: "wrench", meta: "Copper & PEX", imageUrl: "https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Pinpoint diagnostics and durable copper or PEX pipe repairs without tearing out unnecessary drywall." },
      { title: "Water Heater Installation", icon: "flame", meta: "Same-Day", imageUrl: "https://images.pexels.com/photos/29226620/pexels-photo-29226620.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Tank and high-efficiency tankless water heater replacements, expansion tanks, and annual flushes." },
      { title: "Drain Cleaning & Hydro-Jetting", icon: "pipe", meta: "Camera Included", imageUrl: "https://images.pexels.com/photos/12142829/pexels-photo-12142829.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Clearing stubborn kitchen, bath, and main sewer line clogs with full HD video verification." },
      { title: "Sump Pumps & Backups", icon: "shield", meta: "Battery Backup", imageUrl: "https://images.pexels.com/photos/8488035/pexels-photo-8488035.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Heavy-duty cast-iron sump pumps and water-powered backup systems built for spring thaws." },
      { title: "Fixture & Valve Upgrades", icon: "valve", meta: "Upfront Flat Fee", imageUrl: "https://images.pexels.com/photos/10961064/pexels-photo-10961064.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Quarter-turn shutoff valves, hose bibbs, kitchen faucets, disposals, and comfort-height toilets." },
      { title: "Commercial Service Plumbing", icon: "building", meta: "Net-30 Accounts", imageUrl: "https://images.pexels.com/photos/13312223/pexels-photo-13312223.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Grease-line jetting, backflow testing, and priority maintenance for restaurants and property managers." }
    ],

    projects: [
      { title: "Tankless Navien Upgrade & Copper Manifold", category: "Water Heaters", metric: "Completed in 6 hrs", imageUrl: "https://images.pexels.com/photos/29226620/pexels-photo-29226620.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Replaced failing 50-gal tank with high-efficiency tankless unit and labeled isolation manifold." },
      { title: "Whole-Home PEX Repipe & Shutoff Valves", category: "Pipe Repair", metric: "Zero drywall damage", imageUrl: "https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Upgraded galvanized basement trunk lines to Type-L copper headers and Uponor PEX runs." },
      { title: "Commercial Kitchen Main Line Hydro-Jet", category: "Drain Service", metric: "4,000 PSI Clear", imageUrl: "https://images.pexels.com/photos/10961064/pexels-photo-10961064.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Cleared heavy grease buildup and documented flow restoration with HD sewer camera." }
    ],

    reviews: [
      { author: "Greg H.", role: "Homeowner", rating: 5, quote: "Water heater gave out at 7am—Badger Pipe had a new tankless unit running by mid-afternoon for the exact price quoted." },
      { author: "Kendra S.", role: "Property Manager", rating: 5, quote: "Fast dispatch, clean boot covers inside, and clear photos of every repair. Our go-to plumbing crew." },
      { author: "Tom D.", role: "Restaurant Owner", rating: 5, quote: "Hydro-jetted our kitchen main line before dinner rush and showed us the clean camera feed. Straight shooters." },
      { author: "Lindsey A.", role: "Homeowner", rating: 5, quote: "Replaced a failing sump pump before a heavy storm hit. Tidy PVC routing, tested twice, and zero mess left behind." }
    ]
  },

  landscaping: {
    slug: "landscaping",
    category: "exterior",
    label: "Landscaping",
    layoutStyle: "earth-editorial",
    domain: "greenedgelawn.com",
    bizName: "GreenEdge Lawn & Yard",
    tagline: "Crisp Cuts · Mulch, Pavers & Seasonal Care",

    // Warm Cream / Earthy Light Polarity
    themeMode: "light",
    bgColor: "#f7f4ec",
    surfaceColor: "#fffdf9",
    surfaceAltColor: "#ebe6d8",
    textColor: "#1d2619",
    mutedColor: "#4f5b48",
    borderColor: "#d6cfbe",
    primaryColor: "#2f6f3e",
    accentColor: "#b45309",

    heroArch: "editorial-split",
    serviceArch: "zigzag-rows",
    galleryArch: "stacked-cards",
    reviewsArch: "featured-split",
    mobileNavStyle: "slide-right",
    shapeLanguage: "organic-rounded",
    radius: "18px",
    cardRadius: "18px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    brandFont: "DM Sans",
    headingFont: "Merriweather",
    bodyFont: "DM Sans",
    numFont: "DM Sans",
    sectionOrder: ["hero", "services", "industryModule", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "Crisp Cuts.",
    heroYellow: "Sharp Curb Appeal.",
    heroDesc: "Weekly turf maintenance, deep hardwood mulching, paver borders, and seasonal yard cleanups for homeowners and HOAs who take pride in their property.",
    primaryCtaLabel: "Get a Lawn & Yard Quote",
    heroBg: "https://images.pexels.com/photos/33547062/pexels-photo-33547062.jpeg?auto=compress&cs=tinysrgb&w=1600",
    secondaryCtaLabel: "Explore Seasonal Care",
    proof: [
      { value: "Same-Day", label: "Weekly Mow Route" },
      { value: "140+", label: "Local Properties" },
      { value: "5.0 / 5", label: "Neighborhood Favorite" }
    ],

    industryModule: {
      type: "seasonal-plans",
      eyebrow: "Year-Round Property Care",
      heading: "Seasonal Maintenance Rhythm",
      sub: "Lock in your spot on our spring, summer, and fall routes with one simple annual quote.",
      items: [
        { season: "Spring · April–May", title: "Bed Cleanup & Mulch Refresh", desc: "Winter debris removal, crisp spade bed edging, ornamental pruning, and double-shredded hardwood mulch." },
        { season: "Summer · Weekly", title: "Signature Mow & Blade Edge", desc: "Sharp rotary stripes on your set day, vertical sidewalk edging, bed weed spot-checks, and clean blow-off." },
        { season: "Fall · Oct–Nov", title: "Leaf Removal & Turf Winterize", desc: "Full curbside leaf clearing, perennial cutbacks, final low mow, and optional core aeration." }
      ]
    },

    services: [
      { title: "Weekly Mowing & Crisp Edging", icon: "leaf", tag: "Residential & HOA", imageUrl: "https://images.pexels.com/photos/12087398/pexels-photo-12087398.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Reliable weekly cuts with sharp blades, vertical sidewalk edging, string trimming around trees, and spotless blown driveways." },
      { title: "Mulch, Shrubs & Seasonal Cleanups", icon: "tree", tag: "Curb Appeal", imageUrl: "https://images.pexels.com/photos/17208219/pexels-photo-17208219.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Spring and fall leaf cleanups, ornamental shrub sculpting, weed-barrier prep, and rich dark-dyed hardwood mulch installations." },
      { title: "Paver Patios & Retaining Walls", icon: "layers", tag: "Hardscaping", imageUrl: "https://images.pexels.com/photos/33547062/pexels-photo-33547062.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Built-to-last front walkways, backyard seating patios, fire pits, natural stone borders, and yard drainage grading." }
    ],

    projects: [
      { title: "Unilock Backyard Patio & Seat Wall", category: "Hardscaping", metric: "420 sq ft Patio", imageUrl: "https://images.pexels.com/photos/33547062/pexels-photo-33547062.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Compacted limestone base, curved soldier-course border, and recessed step lighting." },
      { title: "Full Front Foundation Regrade & Mulch Beds", category: "Curb Appeal", metric: "2-Day Makeover", imageUrl: "https://images.pexels.com/photos/17208219/pexels-photo-17208219.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Removed overgrown shrubs, installed clean stone edging, hydrangeas, and 8 yards of mulch." },
      { title: "HOA Commons Weekly Turf & Bed Program", category: "Maintenance", metric: "14 Acres Managed", imageUrl: "https://images.pexels.com/photos/11400230/pexels-photo-11400230.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Consistent Thursday route with monthly photo report for board members." }
    ],

    reviews: [
      { author: "Chris B.", role: "Homeowner", rating: 5, quote: "Shows up every Thursday like clockwork, edges every sidewalk crisp, and never blows grass clippings into our mulch beds." },
      { author: "Megan F.", role: "Homeowner", rating: 5, quote: "Transformed our overgrown front beds with fresh stone edging, hydrangeas, and clean mulch in two days." },
      { author: "Dan K.", role: "HOA Board Member", rating: 5, quote: "Our neighborhood common areas have never looked sharper. Monthly photo check-ins make managing the budget effortless." }
    ]
  },

  roofing: {
    slug: "roofing",
    category: "exterior",
    label: "Roofing",
    layoutStyle: "heavy-storm",
    domain: "ridgetoproofing.com",
    bizName: "RidgeTop Roofing & Gutters",
    tagline: "Class-4 Shingles · Built for Midwest Storms",

    // Heavy Charcoal / Red Dark Polarity
    themeMode: "dark",
    bgColor: "#131519",
    surfaceColor: "#1b1e24",
    surfaceAltColor: "#23272f",
    textColor: "#f8fafc",
    mutedColor: "#9ca3af",
    borderColor: "#313641",
    primaryColor: "#dc2626",
    accentColor: "#f59e0b",

    heroArch: "full-bleed-banner",
    serviceArch: "zigzag-rows",
    galleryArch: "stacked-cards",
    reviewsArch: "featured-split",
    mobileNavStyle: "top-compact",
    shapeLanguage: "sharp-heavy",
    radius: "0px",
    cardRadius: "0px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    brandFont: "Inter",
    headingFont: "Oswald",
    bodyFont: "Inter",
    numFont: "Inter",
    sectionOrder: ["hero", "industryModule", "services", "gallery", "reviews", "faq", "estimate"],

    dispatchBar: {
      badge: "STORM RESPONSE",
      text: "Hail or wind damage? Free drone roof inspection & photo report within 24 hours.",
      cta: "Book Free Inspection"
    },

    heroWhite: "Built to Handle",
    heroYellow: "Midwest Storms.",
    heroDesc: "Class-4 architectural shingle replacements, drone storm inspections, seamless 6-inch gutters, and honest leak repairs backed by a 50-year system warranty.",
    primaryCtaLabel: "Book Free Roof Inspection",
    heroBg: "https://images.pexels.com/photos/31771166/pexels-photo-31771166.jpeg?auto=compress&cs=tinysrgb&w=1600",
    secondaryCtaLabel: "See Roofing Systems",
    proof: [
      { value: "1-Day", label: "Most Tear-Off & Installs" },
      { value: "50-Yr", label: "System Shingle Warranty" },
      { value: "100%", label: "Magnetic Nail Sweep" }
    ],

    industryModule: {
      type: "before-after-strip",
      eyebrow: "Roof Transformation Proof",
      heading: "Storm-Worn to Storm-Ready in One Day",
      sub: "Full decking inspection, ice & water shield, synthetic underlayment, and triple magnetic driveway sweep.",
      pairs: [
        { area: "38-Square Full Tear-Off", before: "Curling 3-tab shingles, exposed nails & lifted valleys", after: "Onyx Black Class-4 architectural shingles + ridge vent" },
        { area: "Chimney & Valley Flashing", before: "Cracked tar patch leaking into upstairs drywall", after: "Custom-bent step flashing, counter-flashing & new boot seals" },
        { area: "6-Inch Seamless Gutters", before: "Overflowing sagging 5-inch seams flooding foundation", after: "Heavy-gauge matte black gutters + micro-mesh leaf guards" }
      ]
    },

    services: [
      { title: "Full Roof Replacement", icon: "home", meta: "50-Yr Warranty", imageUrl: "https://images.pexels.com/photos/31771166/pexels-photo-31771166.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Owens Corning architectural shingles, full ice & water shield, ridge ventilation, and spotless tarped cleanup." },
      { title: "Storm & Flashing Repair", icon: "cloud-rain", meta: "Honest Diagnostics", imageUrl: "https://images.pexels.com/photos/33404248/pexels-photo-33404248.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Chimney flashing, valley leaks, pipe boots, and wind-damaged shingle repairs without pushy upsells." },
      { title: "Seamless Gutters & Guards", icon: "droplet", meta: "6-Inch Custom", imageUrl: "https://images.pexels.com/photos/20113440/pexels-photo-20113440.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Site-rolled heavy aluminum gutters, oversized downspouts, and surgical stainless micro-mesh guards." }
    ],

    projects: [
      { title: "38-Square Onyx Black Architectural Tear-Off", category: "Full Roof", metric: "Completed in 1 Day", imageUrl: "https://images.pexels.com/photos/33404080/pexels-photo-33404080.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Two-layer tear-off, 6 sheets of replaced decking, and complete ridge vent upgrade." },
      { title: "Cedar Shake to Standing-Seam Porch Accent", category: "Metal & Shingle", metric: "24-Gauge Steel", imageUrl: "https://images.pexels.com/photos/12319412/pexels-photo-12319412.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Custom standing-seam metal porch roof paired with matching storm-rated main roof." },
      { title: "6-Inch Black Seamless Gutters & Leaf Guards", category: "Gutters", metric: "240 Linear Feet", imageUrl: "https://images.pexels.com/photos/20113440/pexels-photo-20113440.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Eliminated basement window overflow with hidden hangers and micro-mesh protection." }
    ],

    reviews: [
      { author: "Tom & Julie R.", role: "Homeowners", rating: 5, quote: "Tore off two layers, replaced rotted decking, and finished our entire roof before dinner. Not a single nail left in the driveway." },
      { author: "Eric N.", role: "Homeowner", rating: 5, quote: "Gave us an honest $450 flashing repair instead of pushing a whole new roof like two other companies did." },
      { author: "Rachel P.", role: "Homeowner", rating: 5, quote: "Drone photo report made our insurance adjuster call straightforward. Seamless black gutters look sharp against our siding." }
    ]
  },

  handyman: {
    slug: "handyman",
    category: "mechanical",
    label: "Handyman",
    layoutStyle: "craft-workshop",
    domain: "fixitrightrepair.com",
    bizName: "FixIt Right Home Repair",
    tagline: "One Call for Your Whole Punch List",

    // Warm Kraft / Light Neutral Polarity
    themeMode: "light",
    bgColor: "#faf6ef",
    surfaceColor: "#ffffff",
    surfaceAltColor: "#f0e8da",
    textColor: "#1f1a15",
    mutedColor: "#574c40",
    borderColor: "#d9cebc",
    primaryColor: "#c2410c",
    accentColor: "#1f2937",

    heroArch: "punchlist-split",
    serviceArch: "icon-list-2col",
    galleryArch: "uniform-grid",
    reviewsArch: "badge-rows",
    mobileNavStyle: "bottom-sheet",
    shapeLanguage: "utility-clean",
    radius: "4px",
    cardRadius: "6px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    brandFont: "Work Sans",
    headingFont: "Work Sans",
    bodyFont: "Inter",
    numFont: "Inter",
    sectionOrder: ["hero", "industryModule", "services", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "One Call for Your",
    heroYellow: "Whole Punch List.",
    heroDesc: "Finish carpentry, drywall patching, sticking doors, fixture swaps, and pre-closing inspection repairs—done right the first time with zero contractor ghosting.",
    primaryCtaLabel: "Send Your Punch List",
    heroBg: "https://images.pexels.com/photos/5691518/pexels-photo-5691518.jpeg?auto=compress&cs=tinysrgb&w=1600",
    secondaryCtaLabel: "Browse Repair Checklist",
    proof: [
      { value: "Half / Full", label: "Transparent Day Rates" },
      { value: "Text Photo", label: "Fast Ballpark Quotes" },
      { value: "5.0 / 5", label: "Repeat Local Clients" }
    ],

    industryModule: {
      type: "punchlist-builder",
      eyebrow: "Interactive Punch-List Helper",
      heading: "Check off items to bundle into one visit",
      sub: "Most homeowners save money by grouping 3–6 smaller fixes into a single Half-Day or Full-Day booking.",
      items: [
        "Patch drywall hole / texture match",
        "Hang ceiling fan or light fixture",
        "Adjust sticking interior/patio door",
        "Mount TV or floating shelves",
        "Replace vanity faucet or toilet flapper",
        "Repair rotted deck board / loose rail"
      ]
    },

    services: [
      { title: "Drywall Patching & Texture", icon: "grid", meta: "Paint-Ready", imageUrl: "https://images.pexels.com/photos/7218577/pexels-photo-7218577.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Seamless hole repairs, water-stain ceiling patches, tape seams, and knockdown texture matching." },
      { title: "Trim, Baseboards & Doors", icon: "hammer", meta: "Finish Carpentry", imageUrl: "https://images.pexels.com/photos/5691518/pexels-photo-5691518.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Interior pre-hung doors, sticking patio sliders, shoe molding, locksets, and casing upgrades." },
      { title: "Fixtures, Fans & Mounting", icon: "tool", meta: "Clean Installs", imageUrl: "https://images.pexels.com/photos/15406523/pexels-photo-15406523.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "TV wall mounting with hidden cords, ceiling fans, smart locks, towel bars, and garage shelving." },
      { title: "Minor Plumbing & Caulk", icon: "valve", meta: "Leak-Free", imageUrl: "https://images.pexels.com/photos/10961064/pexels-photo-10961064.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Kitchen/bath faucets, under-sink traps, tub recaulking, grout touch-ups, and showerheads." },
      { title: "Deck & Exterior Fixes", icon: "stairs", meta: "Weatherproof", imageUrl: "https://images.pexels.com/photos/5862141/pexels-photo-5862141.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Rotted deck board replacement, stair treads, composite rails, fascia trim, and storm doors." },
      { title: "Realtor Inspection Lists", icon: "clipboard", meta: "Fast Turnaround", imageUrl: "https://images.pexels.com/photos/30413428/pexels-photo-30413428.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Reliable pre-listing prep and home-inspection repair punch lists completed before closing." }
    ],

    projects: [
      { title: "Mudroom Built-In Bench & Coat Hooks", category: "Carpentry", metric: "Custom Fit", imageUrl: "https://images.pexels.com/photos/5691518/pexels-photo-5691518.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Poplar shiplap backing, soft-close cubby bench, and satin painted trim." },
      { title: "Ceiling Leak Drywall Texture Match & Paint", category: "Drywall", metric: "Invisible Blend", imageUrl: "https://images.pexels.com/photos/7218567/pexels-photo-7218567.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Cut out damaged bay, primed stain-block, blended texture, and repainted ceiling corner." },
      { title: "Cedar Deck Stair Rebuild & Composite Rail", category: "Exterior", metric: "Code-Safe", imageUrl: "https://images.pexels.com/photos/5862141/pexels-photo-5862141.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Replaced weathered stringers and added solid composite handrails." }
    ],

    reviews: [
      { author: "Hannah M.", role: "Homeowner", rating: 5, quote: "Knocked out seven nagging house projects in one day—hung two ceiling fans, patched drywall, and fixed a sticking patio door." },
      { author: "Paul G.", role: "Realtor", rating: 5, quote: "My secret weapon for inspection repair lists before closing. Fast, communicative, and clean craftsmanship." },
      { author: "Steve & Nora L.", role: "Homeowners", rating: 5, quote: "Texted three photos of our rotted deck stairs and got a clear ballpark within an hour. Rebuilt rock-solid the next week." },
      { author: "Ben T.", role: "Landlord", rating: 5, quote: "Handles every turnover punch list between tenants—drywall, trim, locksets, and faucets—with zero babysitting." }
    ]
  },

  detailing: {
    slug: "detailing",
    category: "specialty",
    label: "Auto Detailing",
    layoutStyle: "chrome-obsidian",
    domain: "mirrorfinishdetail.com",
    bizName: "MirrorFinish Mobile Detail",
    tagline: "Self-Contained Mobile Ceramic & Gloss Studio",

    // Sleek Obsidian Dark Polarity
    themeMode: "dark",
    bgColor: "#080a0e",
    surfaceColor: "#10141c",
    surfaceAltColor: "#161c28",
    textColor: "#f8fafc",
    mutedColor: "#94a3b8",
    borderColor: "#232c3d",
    primaryColor: "#06b6d4",
    accentColor: "#f43f5e",

    heroArch: "full-bleed-dark",
    serviceArch: "tiered-matrix",
    galleryArch: "horizontal-slider",
    reviewsArch: "carousel",
    mobileNavStyle: "bottom-sheet",
    shapeLanguage: "sleek-tech",
    radius: "10px",
    cardRadius: "12px",
    buttonStyle: "solid",
    cardElevation: "glow",
    brandFont: "Space Grotesk",
    headingFont: "Space Grotesk",
    bodyFont: "Inter",
    numFont: "Inter",
    sectionOrder: ["hero", "services", "industryModule", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "Showroom Shine",
    heroYellow: "at Your Driveway.",
    heroDesc: "100% self-contained mobile steam interior detailing, multi-stage paint correction, and 5-year ceramic coatings delivered right to your home or office.",
    primaryCtaLabel: "Book Mobile Detail",
    heroBg: "https://images.pexels.com/photos/7154633/pexels-photo-7154633.jpeg?auto=compress&cs=tinysrgb&w=1600",
    secondaryCtaLabel: "Compare Packages",
    proof: [
      { value: "100% Mobile", label: "Onboard Spot-Free Water" },
      { value: "5-Year", label: "Ceramic Protection" },
      { value: "4.9 / 5", label: "180+ Enthusiasts" }
    ],

    industryModule: {
      type: "feature-pills-strip",
      eyebrow: "Fully Equipped Van",
      heading: "We bring our own power, steam & deionized water",
      sub: "Zero hose hookups or garage outlets required—park in your driveway or office lot and come back to a mirror finish.",
      items: [
        { icon: "droplet", title: "Deionized Rinse", desc: "Zero mineral water spots even in direct sun." },
        { icon: "flame", title: "212°F Heated Steam", desc: "Deep-cleans leather, vents & salt-stained carpets." },
        { icon: "shield", title: "SiO₂ Ceramic Shield", desc: "Blocks road salt, bug acid & UV clearcoat fade." }
      ]
    },

    detailTiers: [
      {
        name: "Express Reset",
        price: "$195",
        desc: "Maintenance foam bath, wheels, vacuum, wipe-down & glass.",
        features: ["pH-neutral hand wash", "Deep interior vacuum", "Matte UV dash dressing", "3-month spray sealant"]
      },
      {
        name: "Full Interior + Exterior",
        price: "$365",
        popular: true,
        desc: "Our signature bumper-to-bumper showroom transformation.",
        features: ["Everything in Express Reset", "Heated carpet & seat extraction", "Leather clean & condition", "Iron decon & clay bar gloss"]
      },
      {
        name: "Correction & 5-Yr Ceramic",
        price: "$1,150",
        desc: "Multi-stage polish plus hydrophobic 5-year ceramic coating.",
        features: ["1-step machine swirl removal", "Panel-wipe prep & inspection", "5-year body & trim ceramic", "Wheel face ceramic protection"]
      }
    ],

    services: [
      { title: "Full Interior & Exterior Reset", icon: "car", imageUrl: "https://images.pexels.com/photos/11588682/pexels-photo-11588682.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "pH-neutral foam bath, iron decon, steam sanitation, and heated carpet extraction." },
      { title: "Paint Correction & Gloss Polish", icon: "sparkle", imageUrl: "https://images.pexels.com/photos/20042050/pexels-photo-20042050.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Machine removal of wash swirls, oxidation, and light surface scratches." },
      { title: "Ceramic Coating Packages", icon: "shield", imageUrl: "https://images.pexels.com/photos/7154633/pexels-photo-7154633.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Slick hydrophobic shield against Midwest road salt, bug acid, and UV fade." }
    ],

    projects: [
      { title: "Ford F-150 2-Step Correction & 5-Yr Ceramic", category: "Ceramic Coating", metric: "92% Swirl Removal", imageUrl: "https://images.pexels.com/photos/7154633/pexels-photo-7154633.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Restored deep black mirror reflections and sealed paint, glass, and matte trim." },
      { title: "3-Row Family SUV Full Interior Steam Reset", category: "Interior Detail", metric: "Salt & Stain Free", imageUrl: "https://images.pexels.com/photos/15822324/pexels-photo-15822324.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Complete carpet extraction, leather reconditioning, and odor neutralization." },
      { title: "Porsche 911 Gloss Enhancement & Wheel Off Coat", category: "Paint Correction", metric: "Concours Finish", imageUrl: "https://images.pexels.com/photos/20042050/pexels-photo-20042050.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Jeweled clearcoat polish with high-temp ceramic on calipers and barrels." }
    ],

    reviews: [
      { author: "Jordan C.", role: "Truck Owner", rating: 5, quote: "Pulled into my office lot and made my three-year-old black F-150 look wetter than the day it rolled off the showroom floor." },
      { author: "Alyssa V.", role: "SUV Owner", rating: 5, quote: "Got winter salt stains and two kids' worth of spills completely out of our third-row carpets. Worth every penny." },
      { author: "Marcus D.", role: "Porsche Owner", rating: 5, quote: "Two-step polish and ceramic coating brought crazy depth back to my paint. Water beads straight off every single panel." }
    ]
  },

  salon: {
    slug: "salon",
    category: "specialty",
    label: "Salon / Beauty",
    layoutStyle: "boutique-editorial",
    domain: "studioglowhair.com",
    bizName: "Studio Glow Hair & Nails",
    tagline: "Dimensional Color, Precision Cuts & Nail Studio",

    // Warm Editorial Cream / Rose Polarity
    themeMode: "light",
    bgColor: "#fcf7f4",
    surfaceColor: "#ffffff",
    surfaceAltColor: "#f5e9e4",
    textColor: "#2b1c22",
    mutedColor: "#6d525d",
    borderColor: "#e6d2cc",
    primaryColor: "#be185d",
    accentColor: "#b45309",

    heroArch: "editorial-minimal",
    serviceArch: "tabbed-menu",
    galleryArch: "bento-split",
    reviewsArch: "grid-3",
    mobileNavStyle: "fullscreen-overlay",
    shapeLanguage: "soft-pill",
    radius: "999px",
    cardRadius: "24px",
    buttonStyle: "solid",
    cardElevation: "soft-shadow",
    brandFont: "DM Sans",
    headingFont: "Playfair Display",
    bodyFont: "DM Sans",
    numFont: "DM Sans",
    sectionOrder: ["hero", "services", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "Fresh Styles.",
    heroYellow: "Relaxed Appointments.",
    heroDesc: "Lived-in dimensional color, precision haircuts, seamless balayage, and structured builder-gel manicures inside a calm, boutique neighborhood studio.",
    primaryCtaLabel: "Book Now",
    heroBg: "https://images.pexels.com/photos/3992875/pexels-photo-3992875.jpeg?auto=compress&cs=tinysrgb&w=1600",
    secondaryCtaLabel: "Explore Service Menu",
    booking: { label: "Book Online", url: "#estimate" },
    proof: [
      { value: "Online", label: "24/7 Easy Booking" },
      { value: "5.0 / 5", label: "320+ Guest Reviews" },
      { value: "Boutique", label: "1-on-1 Chair Time" }
    ],

    serviceTabs: [
      {
        id: "cuts",
        label: "Cuts & Styling",
        items: [
          { title: "Signature Women's Haircut", price: "$68", duration: "60 min", description: "Consultation, relaxing scalp massage, tailored cut, and bouncy blowout." },
          { title: "Signature Blowout & Waves", price: "$48", duration: "45 min", description: "Round-brush volume or effortless lived-in loose waves." },
          { title: "Express Trim / Fringe Refresh", price: "$32", duration: "30 min", description: "Clean dry dusting or face-framing bang shaping between color visits." }
        ]
      },
      {
        id: "color",
        label: "Color & Balayage",
        items: [
          { title: "Custom Lived-In Balayage", price: "$185+", duration: "3 hrs", description: "Hand-painted dimensional blonde or bronde with root melt, gloss & style." },
          { title: "Partial Foil / Mini Highlight", price: "$135+", duration: "2 hrs", description: "Brightness around the face frame and crown for effortless grow-out." },
          { title: "All-Over Gloss & Tone Refresh", price: "$75", duration: "60 min", description: "Restores mirror shine, neutralizes brassiness, and seals the cuticle." }
        ]
      },
      {
        id: "nails",
        label: "Nail Studio",
        items: [
          { title: "Structured Builder Gel Manicure", price: "$60", duration: "75 min", description: "Gentle cuticle detail, strengthening soft-gel overlay, and sheer or solid color." },
          { title: "Minimalist Nail Art Add-On", price: "$15+", duration: "15 min", description: "Micro-french tips, chrome glaze, or delicate tonal accents." },
          { title: "Spa Gel Removal & Rehab", price: "$35", duration: "40 min", description: "Safe soak-off, nail shaping, keratin treatment, and nourishing oil finish." }
        ]
      }
    ],

    services: [
      { title: "Precision Cuts & Blowouts", icon: "scissors", imageUrl: "https://images.pexels.com/photos/3992875/pexels-photo-3992875.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Tailored haircuts, scalp massage, and signature bouncy blowout styling." },
      { title: "Dimensional Color & Balayage", icon: "sparkle", imageUrl: "https://images.pexels.com/photos/18367682/pexels-photo-18367682.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Lived-in blonding, root melts, custom glosses, and grey blending." },
      { title: "Structured Gel & Nail Care", icon: "gem", imageUrl: "https://images.pexels.com/photos/16363470/pexels-photo-16363470.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Clean cuticle care, builder gel overlays, and minimal editorial nail art." }
    ],

    projects: [
      { title: "Warm Honey Lived-In Balayage & Gloss", category: "Color", metric: "14-Week Grow-Out", imageUrl: "https://images.pexels.com/photos/18367682/pexels-photo-18367682.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Softly rooted honey ribbons blended for low-maintenance seasonal brightness." },
      { title: "Textured Lob Cut & Silk Blowout", category: "Cut & Style", metric: "60-Min Session", imageUrl: "https://images.pexels.com/photos/3993443/pexels-photo-3993443.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Blunt-perimeter movement with subtle internal layering for effortless air-drying." },
      { title: "Sheer Neutral Builder Gel Manicure", category: "Nail Studio", metric: "3+ Week Wear", imageUrl: "https://images.pexels.com/photos/17280274/pexels-photo-17280274.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Clean apex structure finished in a milky neutral gloss." }
    ],

    reviews: [
      { author: "Lauren E.", role: "Salon Guest", rating: 5, quote: "First stylist who actually listened to how low-maintenance I need my blonde to grow out. Three months later it still blends seamlessly." },
      { author: "Maya R.", role: "Salon Guest", rating: 5, quote: "Booking online took thirty seconds and the studio vibe is so calm compared to loud chain salons." },
      { author: "Chloe N.", role: "Salon Guest", rating: 5, quote: "Best structured builder-gel manicure I have ever had—zero lifting even past three weeks and super clean cuticle work." }
    ]
  },

  painting: {
    slug: "painting",
    category: "exterior",
    label: "Painting",
    layoutStyle: "craft-architectural",
    domain: "primecoatpainters.com",
    bizName: "PrimeCoat Painters",
    tagline: "Interior, Exterior & Factory-Smooth Cabinets",

    // High-Contrast Graphite / Gold Dark Polarity
    themeMode: "dark",
    bgColor: "#0e1014",
    surfaceColor: "#161920",
    surfaceAltColor: "#1d222b",
    textColor: "#f8fafc",
    mutedColor: "#9ca3af",
    borderColor: "#2a303c",
    primaryColor: "#eab308",
    accentColor: "#38bdf8",

    heroArch: "split-showcase",
    serviceArch: "staggered-rooms",
    galleryArch: "bento-split",
    reviewsArch: "carousel",
    mobileNavStyle: "top-compact",
    shapeLanguage: "architectural",
    radius: "6px",
    cardRadius: "8px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    brandFont: "Manrope",
    headingFont: "Manrope",
    bodyFont: "Inter",
    numFont: "Inter",
    sectionOrder: ["hero", "gallery", "services", "industryModule", "reviews", "faq", "estimate"],

    heroWhite: "Clean Lines.",
    heroYellow: "Durable Finishes.",
    heroDesc: "Laser-sharp interior repaints, weather-tough exterior siding & trim, and factory-smooth sprayed kitchen cabinets finished on schedule.",
    primaryCtaLabel: "Estimate Walkthrough",
    heroBg: "https://images.pexels.com/photos/4846094/pexels-photo-4846094.jpeg?auto=compress&cs=tinysrgb&w=1600",
    secondaryCtaLabel: "View Craft Process",
    proof: [
      { value: "3-Yr", label: "Written Craft Warranty" },
      { value: "Dust-Free", label: "HEPA Sanding Prep" },
      { value: "5.0 / 5", label: "Top-Rated Local Crew" }
    ],

    industryModule: {
      type: "swatch-strip",
      eyebrow: "Trending Finishes & Sheens",
      heading: "Curated palettes sprayed to factory smoothness",
      sub: "Every project includes complimentary sheen guidance and test patches on your actual lighting.",
      swatches: [
        { name: "Alabaster", code: "SW 7008", hex: "#edeae0", use: "Cabinets & Trim" },
        { name: "Iron Ore", code: "SW 7069", hex: "#434341", use: "Exterior Accent" },
        { name: "Evergreen Fog", code: "SW 9130", hex: "#95978a", use: "Kitchen Island" },
        { name: "Accessible Beige", code: "SW 7036", hex: "#d1c7b8", use: "Living Spaces" },
        { name: "Naval", code: "SW 6244", hex: "#2e3d4e", use: "Front Doors & Built-Ins" }
      ]
    },

    services: [
      { title: "Interior Walls, Ceilings & Trim", icon: "palette", tag: "HEPA Dust-Free Prep", imageUrl: "https://images.pexels.com/photos/4846094/pexels-photo-4846094.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Thorough drywall patching, crisp taped cut lines, HEPA sanding, and washable premium matte or eggshell coatings." },
      { title: "Exterior Siding, Brick & Decks", icon: "home", tag: "Weather-Shield", imageUrl: "https://images.pexels.com/photos/5008399/pexels-photo-5008399.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Soft power washing, thorough scraping, oil/bonding primers, and UV-resistant architectural topcoats built for Midwest winters." },
      { title: "Factory-Smooth Cabinet Refinishing", icon: "brush", tag: "KCMA Enamel", imageUrl: "https://images.pexels.com/photos/16249144/pexels-photo-16249144.jpeg?auto=compress&cs=tinysrgb&w=1200", description: "Degreased, disassembled, primed, and fine-finish HVLP sprayed in a dust-controlled booth for a rock-hard custom cabinet finish." }
    ],

    projects: [
      { title: "Oak Kitchen to Satin Alabaster Sprayed Cabinets", category: "Cabinets", metric: "42 Doors Sprayed", imageUrl: "https://images.pexels.com/photos/6636303/pexels-photo-6636303.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Full grain-fill prep and KCMA-rated catalyzed enamel delivering a factory-new finish." },
      { title: "Two-Story Cedar Siding & Trim Exterior Refresh", category: "Exterior", metric: "10-Yr System", imageUrl: "https://images.pexels.com/photos/5524336/pexels-photo-5524336.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "Scraped, oil-primed bare cedar, caulked all joints, and sprayed two heavy finish coats." },
      { title: "Open-Concept Great Room & Stairwell Repaint", category: "Interior", metric: "Completed in 3 Days", imageUrl: "https://images.pexels.com/photos/4846097/pexels-photo-4846097.jpeg?auto=compress&cs=tinysrgb&w=1200", summary: "18-ft vaulted ceilings, razor-sharp beam cut lines, and zero furniture disruption." }
    ],

    reviews: [
      { author: "Sarah & Mike T.", role: "Homeowners", rating: 5, quote: "Our 1990s oak kitchen cabinets look brand-new factory custom. Prep and masking were surgical and zero overspray anywhere." },
      { author: "Kevin W.", role: "Homeowner", rating: 5, quote: "Cut lines along our vaulted beams are razor straight. Crew communicated every morning and finished right on schedule." },
      { author: "Denise M.", role: "Homeowner", rating: 5, quote: "Full cedar exterior repaint looks incredible. They scraped, oil-primed every bare spot, and left our landscaping spotless." }
    ]
  }
};

// Dedicated agency preset for the main WashCo Web hub (`washco-web`)
export const AGENCY_TEMPLATE_PRESET = {
  slug: "washco-web",
  category: "agency",
  label: "WashCo Web",
  layoutStyle: "studio-slate",
  domain: "washcoweb.com",
  bizName: "WashCo Web",
  tagline: "Boutique Web Design for Local Trades",
  themeMode: "dark",
  bgColor: "#0d0f12",
  surfaceColor: "#16191f",
  surfaceAltColor: "#1c2028",
  textColor: "#f3f4f6",
  mutedColor: "#9ca3af",
  borderColor: "#262b35",
  primaryColor: "#f3f4f6",
  accentColor: "#9ca3af",
  heroArch: "studio-split",
  serviceArch: "flat-cards-3col",
  galleryArch: "browser-grid",
  reviewsArch: "grid-3",
  mobileNavStyle: "top-compact",
  shapeLanguage: "studio-modern",
  radius: "12px",
  cardRadius: "16px",
  buttonStyle: "solid",
  cardElevation: "glass",
  brandFont: "Plus Jakarta Sans",
  headingFont: "Plus Jakarta Sans",
  bodyFont: "Inter",
  numFont: "Inter"
};

export const ALL_DEMO_KEYS = [
  "plumbing",
  "roofing",
  "painting",
  "handyman",
  "landscaping",
  "detailing",
  "salon"
];

export const ALL_TEMPLATE_KEYS = [
  ...ALL_DEMO_KEYS,
  "washco-web"
];

export function getShowroomDropdownLabel(slug) {
  const key = String(slug || "").trim().toLowerCase();
  const resolved = DEMO_ALIAS_MAP[key] || key;
  return SHOWROOM_DROPDOWN_LABELS[resolved] || SHOWROOM_DROPDOWN_LABELS["washco-web"];
}

export function getTemplatePreset(slug) {
  const key = String(slug || "").trim().toLowerCase();
  const resolved = DEMO_ALIAS_MAP[key] || key;
  if (resolved === "washco-web" || !resolved) return AGENCY_TEMPLATE_PRESET;
  return DEMO_TRADE_PRESETS[resolved] || AGENCY_TEMPLATE_PRESET;
}
