// ============================================================
// templates.js — Distinct Industry Layout Presets & Definitions
// Krueger Web Studio · Safe standalone module (no Firestore writes)
// ============================================================

export const FONT_MAP = {
  "Plus Jakarta Sans": "Plus+Jakarta+Sans:wght@400;500;600;700;800",
  "Inter": "Inter:wght@400;500;600;700;800",
  "Barlow Condensed": "Barlow+Condensed:wght@600;700;800",
  "Space Grotesk": "Space+Grotesk:wght@500;600;700",
  "IBM Plex Sans": "IBM+Plex+Sans:wght@400;500;600;700",
  "DM Sans": "DM+Sans:wght@400;500;600;700",
  "Fraunces": "Fraunces:opsz,wght@9..144,500;9..144,700;9..144,800",
  "Oswald": "Oswald:wght@500;600;700",
  "Work Sans": "Work+Sans:wght@400;500;600;700;800",
  "Syne": "Syne:wght@600;700;800",
  "Playfair Display": "Playfair+Display:ital,wght@0,500;0,700;0,800;1,500",
  "Manrope": "Manrope:wght@500;600;700;800",
  "Montserrat": "Montserrat:wght@600;700;800",
  "Outfit": "Outfit:wght@500;600;700;800",
  "Roboto": "Roboto:wght@400;500;700"
};

export const DEMO_ALIAS_MAP = {
  auto: "detailing",
  "auto-detailing": "detailing",
  beauty: "salon",
  carpentry: "handyman",
  lawn: "landscaping",
  agency: "web-services",
  studio: "web-services",
  "studio-slate": "web-services",
  // Legacy & style-name aliases for backwards compatibility
  "trade-bold": "plumbing",
  "dispatch-light": "plumbing",
  "voltage-sharp": "electrical",
  "voltage-industrial": "electrical",
  "climate-split": "hvac",
  "climate-corporate": "hvac",
  "modern-clean": "cleaning",
  "airy-clean": "cleaning",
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
  "craft-architectural": "painting"
};

// ============================================================
// 10 INDUSTRY TRADE TEMPLATES + 1 AGENCY STUDIO TEMPLATE (11)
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
    serviceArch: "icon-list-2col",
    galleryArch: "spec-grid",
    shapeLanguage: "sharp-clean",
    radius: "4px",
    cardRadius: "4px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    headingFont: "Barlow Condensed",
    bodyFont: "Inter",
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
    secondaryCtaLabel: "Request Flat-Rate Quote",
    proof: [
      { value: "24/7", label: "Emergency Dispatch" },
      { value: "4.9 ★", label: "210+ Local Reviews" },
      { value: "Flat-Rate", label: "Upfront Written Quotes" }
    ],

    industryModule: {
      type: "emergency-picker",
      eyebrow: "24/7 Emergency Quick-Picker",
      heading: "What issue can we solve right now?",
      sub: "Tap your plumbing emergency to pre-fill your quote or jump straight to priority dispatch.",
      items: [
        { id: "leak", icon: "💧", label: "Active Leak / Burst Pipe", eta: "60–90 min ETA", note: "Emergency water leak or burst pipe — need fast shutoff & repair." },
        { id: "water-heater", icon: "🔥", label: "No Hot Water / Heater Out", eta: "Same-day install", note: "Water heater out or leaking — need tank or tankless quote." },
        { id: "drain", icon: "🚿", label: "Main Sewer or Drain Clog", eta: "Hydro-jet ready", note: "Backed-up drain or main sewer line clog needing camera/clearing." },
        { id: "sump", icon: "🏠", label: "Sump Pump / Basement Water", eta: "Priority route", note: "Sump pump failure or backup battery check requested." }
      ]
    },

    services: [
      { title: "Leak Detection & Pipe Repair", icon: "🔧", meta: "Copper & PEX", description: "Pinpoint diagnostics and durable copper or PEX pipe repairs without tearing out unnecessary drywall." },
      { title: "Water Heater Installation", icon: "🔥", meta: "Same-Day", description: "Tank and high-efficiency tankless water heater replacements, expansion tanks, and annual flushes." },
      { title: "Drain Cleaning & Hydro-Jetting", icon: "🚿", meta: "Camera Included", description: "Clearing stubborn kitchen, bath, and main sewer line clogs with full HD video verification." },
      { title: "Sump Pumps & Backups", icon: "🛡️", meta: "Battery Backup", description: "Heavy-duty cast-iron sump pumps and water-powered backup systems built for spring thaws." },
      { title: "Fixture & Valve Upgrades", icon: "🚰", meta: "Upfront Flat Fee", description: "Quarter-turn shutoff valves, hose bibbs, kitchen faucets, disposals, and comfort-height toilets." },
      { title: "Commercial Service Plumbing", icon: "🏢", meta: "Net-30 Accounts", description: "Grease-line jetting, backflow testing, and priority maintenance for restaurants and property managers." }
    ],

    projects: [
      { title: "Tankless Navien Upgrade & Copper Manifold", category: "Water Heaters", metric: "Completed in 6 hrs", summary: "Replaced failing 50-gal tank with high-efficiency tankless unit and labeled isolation manifold." },
      { title: "Whole-Home PEX Repipe & Shutoff Valves", category: "Pipe Repair", metric: "Zero drywall damage", summary: "Upgraded galvanized basement trunk lines to Type-L copper headers and Uponor PEX runs." },
      { title: "Commercial Kitchen Main Line Hydro-Jet", category: "Drain Service", metric: "4,000 PSI Clear", summary: "Cleared heavy grease buildup and documented flow restoration with HD sewer camera." }
    ],

    reviews: [
      { author: "Greg H.", role: "Homeowner", rating: 5, quote: "Water heater gave out at 7am—Badger Pipe had a new tankless unit running by mid-afternoon for the exact price quoted." },
      { author: "Kendra S.", role: "Property Manager", rating: 5, quote: "Fast dispatch, clean boot covers inside, and clear photos of every repair. Our go-to plumbing crew." },
      { author: "Tom D.", role: "Restaurant Owner", rating: 5, quote: "Hydro-jetted our kitchen main line before dinner rush and showed us the clean camera feed. Straight shooters." }
    ]
  },

  electrical: {
    slug: "electrical",
    category: "mechanical",
    label: "Electrical",
    layoutStyle: "voltage-industrial",
    domain: "voltlineelectric.com",
    bizName: "VoltLine Electric",
    tagline: "Master Electricians · Panel, EV & Shop Power",

    // Bold Dark Slate Surface Polarity
    themeMode: "dark",
    bgColor: "#0a0e14",
    surfaceColor: "#111824",
    surfaceAltColor: "#162030",
    textColor: "#f1f5f9",
    mutedColor: "#94a3b8",
    borderColor: "#263348",
    primaryColor: "#f59e0b",
    accentColor: "#38bdf8",

    heroArch: "industrial-split",
    serviceArch: "flat-cards-3col",
    galleryArch: "asymmetric-bento",
    shapeLanguage: "sharp-industrial",
    radius: "2px",
    cardRadius: "2px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    headingFont: "Space Grotesk",
    bodyFont: "IBM Plex Sans",
    sectionOrder: ["hero", "services", "industryModule", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "Safe Power Upgrades",
    heroYellow: "for Home & Shop.",
    heroDesc: "Code-compliant 200A panel upgrades, Level 2 EV charger installs, recessed LED lighting, and commercial troubleshooting by master electricians.",
    primaryCtaLabel: "Request Electrical Quote",
    secondaryCtaLabel: "Inspect Service Specs",
    proof: [
      { value: "Master", label: "Licensed & Insured" },
      { value: "200A", label: "Panel & EV Specialists" },
      { value: "5.0 ★", label: "Verified Google Rating" }
    ],

    industryModule: {
      type: "panel-checker",
      eyebrow: "Quick Load & EV Readiness",
      heading: "Planning a charger, hot tub, or shop upgrade?",
      sub: "Select your current electrical setup to jump directly to a tailored estimate request.",
      items: [
        { id: "ev-l2", label: "EV Level 2 Charger", spec: "40A–60A Circuit", note: "Interested in a dedicated Level 2 EV charger install (garage wall connector)." },
        { id: "panel-200", label: "100A → 200A Upgrade", spec: "Full Service Change", note: "Looking to upgrade an older 100A panel to a 200A breaker box with surge protection." },
        { id: "subpanel", label: "Garage / Pole-Barn Subpanel", spec: "60A–100A Feed", note: "Need a subpanel, welder outlet, and high-bay LED lighting for a shop or garage." }
      ]
    },

    services: [
      { title: "200A Panel Upgrades", icon: "⚡", meta: "Permits Included", description: "Modern breaker panels, clean circuit labeling, grounding upgrades, and whole-home surge protection." },
      { title: "EV Charger Installation", icon: "🔌", meta: "Tesla & J1772", description: "Dedicated Level 2 home and commercial garage EV charging stations wired neatly in conduit." },
      { title: "Lighting & Shop Wiring", icon: "💡", meta: "LED Retrofits", description: "Recessed LEDs, pole-barn subpanels, ceiling fans, dimmer switches, and thorough safety inspections." }
    ],

    projects: [
      { title: "200A Square D Panel & Whole-Home Surge", category: "Panel Upgrade", metric: "Passed 1st Inspection", summary: "Clean overhead mast rebuild, labeled AFCI/GFCI breakers, and Type-1 surge arrestor." },
      { title: "Garage Tesla Universal Wall Connector", category: "EV Charging", metric: "60A Hardwired", summary: "Concealed EMT run directly to bay wall with load-sharing configuration." },
      { title: "Pole-Barn 100A Subpanel & High-Bay LEDs", category: "Shop Wiring", metric: "14 Fixtures Wired", summary: "Trenched feeder, dedicated 240V compressor drop, and daylight workshop lighting." }
    ],

    reviews: [
      { author: "Matt D.", role: "Homeowner", rating: 5, quote: "Upgraded our 1960s 100A box to a clean 200A panel plus a Level 2 EV charger. Inspector complimented how neat the conduit work was." },
      { author: "Rachel T.", role: "Cafe Owner", rating: 5, quote: "Rewired our commercial espresso line after hours so we didn't miss a single morning rush." }
    ]
  },

  hvac: {
    slug: "hvac",
    category: "mechanical",
    label: "HVAC",
    layoutStyle: "climate-corporate",
    domain: "fourseasonscomfort.com",
    bizName: "Four Seasons Comfort Air",
    tagline: "Heating, Cooling & Air Quality Specialists",

    // Clean Corporate Gray/White Surface Polarity
    themeMode: "light",
    bgColor: "#f8fafc",
    surfaceColor: "#ffffff",
    surfaceAltColor: "#eef2f6",
    textColor: "#0f172a",
    mutedColor: "#475569",
    borderColor: "#d8e0ea",
    primaryColor: "#0369a1",
    accentColor: "#f97316",

    heroArch: "dispatch-banner",
    serviceArch: "tabbed-menu",
    galleryArch: "spec-rows",
    shapeLanguage: "crisp-corporate",
    radius: "6px",
    cardRadius: "8px",
    buttonStyle: "solid",
    cardElevation: "shadow",
    headingFont: "Plus Jakarta Sans",
    bodyFont: "Inter",
    sectionOrder: ["hero", "industryModule", "services", "gallery", "reviews", "faq", "estimate"],

    dispatchBar: {
      badge: "PRIORITY SERVICE",
      text: "No heat or AC out today? Stocked service vans dispatched same-day.",
      cta: "Book Same-Day Tech"
    },

    heroWhite: "Heating & Cooling",
    heroYellow: "Done Right Year-Round.",
    heroDesc: "High-efficiency furnace installs, AC tune-ups, cold-climate heat pumps, and 24/7 no-heat emergency service with 10-year parts & labor backing.",
    primaryCtaLabel: "Schedule HVAC Service",
    secondaryCtaLabel: "Compare System Options",
    proof: [
      { value: "Same-Day", label: "No-Heat / No-Cool Calls" },
      { value: "10-Yr", label: "Parts & Labor Warranty" },
      { value: "98% AFUE", label: "High-Efficiency Systems" }
    ],

    industryModule: {
      type: "emergency-picker",
      eyebrow: "Fast Comfort Dispatch",
      heading: "Choose heating, cooling, or urgent repair",
      sub: "Tell us what your system is doing so we send the right technician and parts.",
      items: [
        { id: "no-heat", icon: "🔥", label: "Furnace Out / Blowing Cold", eta: "Same-day van", note: "No heat emergency — furnace failing to ignite or blowing cold air." },
        { id: "no-ac", icon: "❄️", label: "AC Not Cooling", eta: "Same-day diagnostic", note: "Central AC or heat pump not keeping up / warm air from vents." },
        { id: "replace", icon: "📊", label: "Free System Replacement Quote", eta: "0% Financing", note: "Interested in a high-efficiency furnace + AC or heat pump replacement quote." },
        { id: "tuneup", icon: "🌬️", label: "Seasonal Tune-Up / Ducts", eta: "$89 Special", note: "Looking to book a seasonal furnace or AC tune-up and filter check." }
      ]
    },

    serviceTabs: [
      {
        id: "heating",
        label: "Heating",
        items: [
          { title: "Furnace Diagnostics & Repair", price: "Same-Day", description: "Ignitors, flame sensors, blower motors, control boards, and heat exchanger safety checks." },
          { title: "98% Modulating Furnace Install", price: "Free Quote", description: "Ultra-quiet variable-speed heating engineered to cut winter gas bills noticeably." },
          { title: "Boiler & Radiant Service", price: "Licensed", description: "Hydronic zone valves, circulator pumps, and annual efficiency flushes." }
        ]
      },
      {
        id: "cooling",
        label: "Cooling & Heat Pumps",
        items: [
          { title: "Central AC Repair & Recharge", price: "Upfront", description: "Capacitors, refrigerant leak checks, coil cleaning, and condensate drain clearing." },
          { title: "Cold-Climate Heat Pumps", price: "Dual-Fuel", description: "High-SEER inverter heat pumps that pair seamlessly with gas backup for winter savings." },
          { title: "Ductless Mini-Splits", price: "Zone Control", description: "Targeted heating and cooling for bonus rooms, sunrooms, and home workshops." }
        ]
      },
      {
        id: "air-quality",
        label: "Air Quality",
        items: [
          { title: "Whole-Home Humidifiers", price: "Installed", description: "Balanced winter humidity to protect hardwood floors and reduce dry indoor air." },
          { title: "Media Air Cleaners & UV", price: "MERV-16", description: "Deep-pleated hospital-grade filtration for allergies, dust, and pet dander." },
          { title: "Smart Thermostats & Zoning", price: "Pro Wired", description: "Ecobee and Nest calibration plus motorized damper balancing for even rooms." }
        ]
      }
    ],

    services: [
      { title: "Furnace Repair & Install", icon: "🔥", description: "Reliable winter heating diagnostics and quiet variable-speed replacements." },
      { title: "Air Conditioning & Heat Pumps", icon: "❄️", description: "Seasonal AC tune-ups, refrigerant diagnostics, and dual-fuel systems." },
      { title: "Ductwork & Air Quality", icon: "🌬️", description: "Whole-home humidifiers, media air cleaners, and balanced room airflow." }
    ],

    projects: [
      { title: "97% Modulating Furnace & AprilAire Humidifier", category: "Heating", metric: "24% Lower Gas Bill", summary: "Full sheet-metal plenum upgrade with whisper-quiet ECM blower and bypass humidifier." },
      { title: "Dual-Zone Ductless Mini-Split Bonus Room", category: "Cooling", metric: "1-Day Install", summary: "Independent bedroom and office comfort zones with concealed exterior line-set cover." },
      { title: "Smart Thermostat & Return Trunk Redesign", category: "Airflow", metric: "Balanced 2nd Floor", summary: "Expanded undersized return air trunk to eliminate upstairs hot and cold spots." }
    ],

    reviews: [
      { author: "Brian K.", role: "Homeowner", rating: 5, quote: "Furnace quit during a January cold snap. Tech arrived within two hours, had the ignitor and board on the truck, and didn't upsell us." },
      { author: "Linda W.", role: "Homeowner", rating: 5, quote: "Our new two-stage furnace and AC dropped our winter gas bill noticeably and fixed the cold upstairs bedrooms." }
    ]
  },

  cleaning: {
    slug: "cleaning",
    category: "specialty",
    label: "Cleaning",
    layoutStyle: "airy-clean",
    domain: "brightspaceclean.com",
    bizName: "BrightSpace Commercial Cleaning",
    tagline: "Spotless Offices · Bonded Night Crews",

    // Airy Light Mint/White Polarity
    themeMode: "light",
    bgColor: "#f5fbfa",
    surfaceColor: "#ffffff",
    surfaceAltColor: "#e6f4f1",
    textColor: "#0c2526",
    mutedColor: "#426365",
    borderColor: "#cde5e0",
    primaryColor: "#059669",
    accentColor: "#0891b2",

    heroArch: "centered-clean",
    serviceArch: "checklist-accordion",
    galleryArch: "before-after-strip",
    shapeLanguage: "soft-modern",
    radius: "16px",
    cardRadius: "16px",
    buttonStyle: "solid",
    cardElevation: "shadow",
    headingFont: "DM Sans",
    bodyFont: "Inter",
    sectionOrder: ["hero", "industryModule", "services", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "Spotless Offices.",
    heroYellow: "Reliable Night Crews.",
    heroDesc: "Consistent commercial janitorial care, medical-office disinfecting, and floor maintenance tailored around your business hours—with photo-verified inspections.",
    primaryCtaLabel: "Get a Cleaning Proposal",
    secondaryCtaLabel: "View Janitorial Checklists",
    proof: [
      { value: "99.4%", label: "Client Retention Rate" },
      { value: "Bonded", label: "Background-Checked Crews" },
      { value: "Custom", label: "Nightly & Weekly Plans" }
    ],

    industryModule: {
      type: "before-after-strip",
      eyebrow: "Visible Reset Standard",
      heading: "Before & After Facility Transformations",
      sub: "Every crew follows a color-coded checklist and leaves surfaces disinfected, streak-free, and guest-ready.",
      pairs: [
        { area: "Lobby & Glass Entryways", before: "Smudged doors, tracked salt & dulled tile grout", after: "Streak-free glass, HEPA-mopped stone & sanitized handles" },
        { area: "Medical & Dental Suites", before: "Standard wipe-down with inconsistent cross-check", after: "Hospital-grade dwell-time disinfecting & logged QA sheet" },
        { area: "VCT & Showroom Floors", before: "Yellowed wax, black scuff marks & hazy finish", after: "Full machine strip, neutral rinse & 4-coat wet-look seal" }
      ]
    },

    services: [
      { title: "Nightly Office Janitorial", icon: "🧹", checklist: ["Restrooms sanitized & restocked", "Breakroom sinks, tables & appliances", "Trash/recycling liner rotation", "Entry glass & high-touch disinfection"], description: "Restrooms, breakrooms, glass entryways, and workstations cleaned quietly on your exact schedule." },
      { title: "Floor Care & Extraction", icon: "✨", checklist: ["VCT stripping & high-gloss waxing", "Tile & grout rotary scrubbing", "Low-moisture commercial carpet care", "Auto-scrubber warehouse aisles"], description: "Extend the life of your commercial flooring with scheduled deep restoration." },
      { title: "Post-Construction Turnover", icon: "🏢", checklist: ["Fine drywall dust HEPA vacuuming", "Sticker & paint-speck glass detail", "Cabinet interior & trim wipe-down", "Move-in walkthrough ready finish"], description: "Fine dust removal, interior glass detailing, and final move-in ready preparation." }
    ],

    projects: [
      { title: "18,000 sq ft Dental & Medical Suite Care", category: "Medical Grade", metric: "5 Nights / Week", summary: "EPA-listed disinfecting protocol with zero missed rooms over 14 consecutive months." },
      { title: "Showroom VCT Floor Strip & High-Gloss Seal", category: "Floor Care", metric: "4,200 sq ft Restored", summary: "Weekend turnaround delivering a durable mirror-bright floor ahead of Monday opening." },
      { title: "New Tenant Build-Out Final Dust & Glass Detail", category: "Post-Build", metric: "Same-Week Turnkey", summary: "Two-pass HEPA dust extraction across offices, conference glass, and restrooms." }
    ],

    reviews: [
      { author: "Stephanie L.", role: "Clinic Operations", rating: 5, quote: "We went through three flaky cleaning services before BrightSpace. Eight months in and our clinic sparkles every single Monday." },
      { author: "David P.", role: "General Contractor", rating: 5, quote: "Their post-construction crew made our commercial turnover spotless ahead of the owner walkthrough." }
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
    galleryArch: "masonry-editorial",
    shapeLanguage: "organic-rounded",
    radius: "18px",
    cardRadius: "18px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    headingFont: "Fraunces",
    bodyFont: "DM Sans",
    sectionOrder: ["hero", "services", "industryModule", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "Crisp Cuts.",
    heroYellow: "Sharp Curb Appeal.",
    heroDesc: "Weekly turf maintenance, deep hardwood mulching, paver borders, and seasonal yard cleanups for homeowners and HOAs who take pride in their property.",
    primaryCtaLabel: "Get a Lawn & Yard Quote",
    secondaryCtaLabel: "Explore Seasonal Care",
    proof: [
      { value: "Same-Day", label: "Weekly Mow Route" },
      { value: "140+", label: "Local Properties" },
      { value: "5.0 ★", label: "Neighborhood Favorite" }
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
      { title: "Weekly Mowing & Crisp Edging", icon: "🌿", tag: "Residential & HOA", description: "Reliable weekly cuts with sharp blades, vertical sidewalk edging, string trimming around trees, and spotless blown driveways." },
      { title: "Mulch, Shrubs & Seasonal Cleanups", icon: "🌳", tag: "Curb Appeal", description: "Spring and fall leaf cleanups, ornamental shrub sculpting, weed-barrier prep, and rich dark-dyed hardwood mulch installations." },
      { title: "Paver Patios & Retaining Walls", icon: "🪨", tag: "Hardscaping", description: "Built-to-last front walkways, backyard seating patios, fire pits, natural stone borders, and yard drainage grading." }
    ],

    projects: [
      { title: "Unilock Backyard Patio & Seat Wall", category: "Hardscaping", metric: "420 sq ft Patio", summary: "Compacted limestone base, curved soldier-course border, and recessed step lighting." },
      { title: "Full Front Foundation Regrade & Mulch Beds", category: "Curb Appeal", metric: "2-Day Makeover", summary: "Removed overgrown shrubs, installed clean stone edging, hydrangeas, and 8 yards of mulch." },
      { title: "HOA Commons Weekly Turf & Bed Program", category: "Maintenance", metric: "14 Acres Managed", summary: "Consistent Thursday route with monthly photo report for board members." }
    ],

    reviews: [
      { author: "Chris B.", role: "Homeowner", rating: 5, quote: "Shows up every Thursday like clockwork, edges every sidewalk crisp, and never blows grass clippings into our mulch beds." },
      { author: "Megan F.", role: "Homeowner", rating: 5, quote: "Transformed our overgrown front beds with fresh stone edging, hydrangeas, and clean mulch in two days." }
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
    serviceArch: "flat-cards-3col",
    galleryArch: "before-after-strip",
    shapeLanguage: "sharp-heavy",
    radius: "0px",
    cardRadius: "0px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    headingFont: "Oswald",
    bodyFont: "Inter",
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
      { title: "Full Roof Replacement", icon: "🏠", meta: "50-Yr Warranty", description: "Owens Corning architectural shingles, full ice & water shield, ridge ventilation, and spotless tarped cleanup." },
      { title: "Storm & Flashing Repair", icon: "🌧️", meta: "Honest Diagnostics", description: "Chimney flashing, valley leaks, pipe boots, and wind-damaged shingle repairs without pushy upsells." },
      { title: "Seamless Gutters & Guards", icon: "💧", meta: "6-Inch Custom", description: "Site-rolled heavy aluminum gutters, oversized downspouts, and surgical stainless micro-mesh guards." }
    ],

    projects: [
      { title: "38-Square Onyx Black Architectural Tear-Off", category: "Full Roof", metric: "Completed in 1 Day", summary: "Two-layer tear-off, 6 sheets of replaced decking, and complete ridge vent upgrade." },
      { title: "Cedar Shake to Standing-Seam Porch Accent", category: "Metal & Shingle", metric: "24-Gauge Steel", summary: "Custom standing-seam metal porch roof paired with matching storm-rated main roof." },
      { title: "6-Inch Black Seamless Gutters & Leaf Guards", category: "Gutters", metric: "240 Linear Feet", summary: "Eliminated basement window overflow with hidden hangers and micro-mesh protection." }
    ],

    reviews: [
      { author: "Tom & Julie R.", role: "Homeowners", rating: 5, quote: "Tore off two layers, replaced rotted decking, and finished our entire roof before dinner. Not a single nail left in the driveway." },
      { author: "Eric N.", role: "Homeowner", rating: 5, quote: "Gave us an honest $450 flashing repair instead of pushing a whole new roof like two other companies did." }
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
    galleryArch: "spec-grid",
    shapeLanguage: "utility-clean",
    radius: "4px",
    cardRadius: "6px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    headingFont: "Work Sans",
    bodyFont: "Inter",
    sectionOrder: ["hero", "industryModule", "services", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "One Call for Your",
    heroYellow: "Whole Punch List.",
    heroDesc: "Finish carpentry, drywall patching, sticking doors, fixture swaps, and pre-closing inspection repairs—done right the first time with zero contractor ghosting.",
    primaryCtaLabel: "Send Your Punch List",
    secondaryCtaLabel: "Browse Repair Checklist",
    proof: [
      { value: "Half / Full", label: "Transparent Day Rates" },
      { value: "Text Photo", label: "Fast Ballpark Quotes" },
      { value: "5.0 ★", label: "Repeat Local Clients" }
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
      { title: "Drywall Patching & Texture", icon: "🧱", meta: "Paint-Ready", description: "Seamless hole repairs, water-stain ceiling patches, tape seams, and knockdown texture matching." },
      { title: "Trim, Baseboards & Doors", icon: "🔨", meta: "Finish Carpentry", description: "Interior pre-hung doors, sticking patio sliders, shoe molding, locksets, and casing upgrades." },
      { title: "Fixtures, Fans & Mounting", icon: "🛠️", meta: "Clean Installs", description: "TV wall mounting with hidden cords, ceiling fans, smart locks, towel bars, and garage shelving." },
      { title: "Minor Plumbing & Caulk", icon: "🚰", meta: "Leak-Free", description: "Kitchen/bath faucets, under-sink traps, tub recaulking, grout touch-ups, and showerheads." },
      { title: "Deck & Exterior Fixes", icon: "🪜", meta: "Weatherproof", description: "Rotted deck board replacement, stair treads, composite rails, fascia trim, and storm doors." },
      { title: "Realtor Inspection Lists", icon: "📋", meta: "Fast Turnaround", description: "Reliable pre-listing prep and home-inspection repair punch lists completed before closing." }
    ],

    projects: [
      { title: "Mudroom Built-In Bench & Coat Hooks", category: "Carpentry", metric: "Custom Fit", summary: "Poplar shiplap backing, soft-close cubby bench, and satin painted trim." },
      { title: "Ceiling Leak Drywall Texture Match & Paint", category: "Drywall", metric: "Invisible Blend", summary: "Cut out damaged bay, primed stain-block, blended texture, and repainted ceiling corner." },
      { title: "Cedar Deck Stair Rebuild & Composite Rail", category: "Exterior", metric: "Code-Safe", summary: "Replaced weathered stringers and added solid composite handrails." }
    ],

    reviews: [
      { author: "Hannah M.", role: "Homeowner", rating: 5, quote: "Knocked out seven nagging house projects in one day—hung two ceiling fans, patched drywall, and fixed a sticking patio door." },
      { author: "Paul G.", role: "Realtor", rating: 5, quote: "My secret weapon for inspection repair lists before closing. Fast, communicative, and clean craftsmanship." }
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
    galleryArch: "spotlight-strip",
    shapeLanguage: "sleek-tech",
    radius: "10px",
    cardRadius: "12px",
    buttonStyle: "solid",
    cardElevation: "glow",
    headingFont: "Syne",
    bodyFont: "Inter",
    sectionOrder: ["hero", "services", "industryModule", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "Showroom Shine",
    heroYellow: "at Your Driveway.",
    heroDesc: "100% self-contained mobile steam interior detailing, multi-stage paint correction, and 5-year ceramic coatings delivered right to your home or office.",
    primaryCtaLabel: "Book Mobile Detail",
    secondaryCtaLabel: "Compare Packages",
    proof: [
      { value: "100% Mobile", label: "Onboard Spot-Free Water" },
      { value: "5-Year", label: "Ceramic Protection" },
      { value: "4.9 ★", label: "180+ Enthusiasts" }
    ],

    industryModule: {
      type: "feature-pills-strip",
      eyebrow: "Fully Equipped Van",
      heading: "We bring our own power, steam & deionized water",
      sub: "Zero hose hookups or garage outlets required—park in your driveway or office lot and come back to a mirror finish.",
      items: [
        { icon: "💧", title: "Deionized Rinse", desc: "Zero mineral water spots even in direct sun." },
        { icon: "🔥", title: "212°F Heated Steam", desc: "Deep-cleans leather, vents & salt-stained carpets." },
        { icon: "🛡️", title: "SiO₂ Ceramic Shield", desc: "Blocks road salt, bug acid & UV clearcoat fade." }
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
      { title: "Full Interior & Exterior Reset", icon: "🚘", description: "pH-neutral foam bath, iron decon, steam sanitation, and heated carpet extraction." },
      { title: "Paint Correction & Gloss Polish", icon: "✨", description: "Machine removal of wash swirls, oxidation, and light surface scratches." },
      { title: "Ceramic Coating Packages", icon: "🛡️", description: "Slick hydrophobic shield against Midwest road salt, bug acid, and UV fade." }
    ],

    projects: [
      { title: "Ford F-150 2-Step Correction & 5-Yr Ceramic", category: "Ceramic Coating", metric: "92% Swirl Removal", summary: "Restored deep black mirror reflections and sealed paint, glass, and matte trim." },
      { title: "3-Row Family SUV Full Interior Steam Reset", category: "Interior Detail", metric: "Salt & Stain Free", summary: "Complete carpet extraction, leather reconditioning, and odor neutralization." },
      { title: "Porsche 911 Gloss Enhancement & Wheel Off Coat", category: "Paint Correction", metric: "Concours Finish", summary: "Jeweled clearcoat polish with high-temp ceramic on calipers and barrels." }
    ],

    reviews: [
      { author: "Jordan C.", role: "Truck Owner", rating: 5, quote: "Pulled into my office lot and made my three-year-old black F-150 look wetter than the day it rolled off the showroom floor." },
      { author: "Alyssa V.", role: "SUV Owner", rating: 5, quote: "Got winter salt stains and two kids' worth of spills completely out of our third-row carpets. Worth every penny." }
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
    galleryArch: "editorial-gallery",
    shapeLanguage: "soft-pill",
    radius: "999px",
    cardRadius: "24px",
    buttonStyle: "solid",
    cardElevation: "soft-shadow",
    headingFont: "Playfair Display",
    bodyFont: "DM Sans",
    sectionOrder: ["hero", "services", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "Fresh Styles.",
    heroYellow: "Relaxed Appointments.",
    heroDesc: "Lived-in dimensional color, precision haircuts, seamless balayage, and structured builder-gel manicures inside a calm, boutique neighborhood studio.",
    primaryCtaLabel: "Book an Appointment",
    secondaryCtaLabel: "Explore Service Menu",
    booking: { label: "Book Online", url: "#estimate" },
    proof: [
      { value: "Online", label: "24/7 Easy Booking" },
      { value: "5.0 ★", label: "320+ Guest Reviews" },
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
      { title: "Precision Cuts & Blowouts", icon: "✂️", description: "Tailored haircuts, scalp massage, and signature bouncy blowout styling." },
      { title: "Dimensional Color & Balayage", icon: "💇", description: "Lived-in blonding, root melts, custom glosses, and grey blending." },
      { title: "Structured Gel & Nail Care", icon: "💅", description: "Clean cuticle care, builder gel overlays, and minimal editorial nail art." }
    ],

    projects: [
      { title: "Warm Honey Lived-In Balayage & Gloss", category: "Color", metric: "14-Week Grow-Out", summary: "Softly rooted honey ribbons blended for low-maintenance seasonal brightness." },
      { title: "Textured Lob Cut & Silk Blowout", category: "Cut & Style", metric: "60-Min Session", summary: "Blunt-perimeter movement with subtle internal layering for effortless air-drying." },
      { title: "Sheer Neutral Builder Gel Manicure", category: "Nail Studio", metric: "3+ Week Wear", summary: "Clean apex structure finished in a milky neutral gloss." }
    ],

    reviews: [
      { author: "Lauren E.", role: "Salon Guest", rating: 5, quote: "First stylist who actually listened to how low-maintenance I need my blonde to grow out. Three months later it still blends seamlessly." },
      { author: "Maya R.", role: "Salon Guest", rating: 5, quote: "Booking online took thirty seconds and the studio vibe is so calm compared to loud chain salons." }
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
    serviceArch: "zigzag-rows",
    galleryArch: "asymmetric-bento",
    shapeLanguage: "architectural",
    radius: "6px",
    cardRadius: "8px",
    buttonStyle: "solid",
    cardElevation: "bordered",
    headingFont: "Manrope",
    bodyFont: "Inter",
    sectionOrder: ["hero", "services", "industryModule", "gallery", "reviews", "faq", "estimate"],

    heroWhite: "Clean Lines.",
    heroYellow: "Durable Finishes.",
    heroDesc: "Laser-sharp interior repaints, weather-tough exterior siding & trim, and factory-smooth sprayed kitchen cabinets finished on schedule.",
    primaryCtaLabel: "Request Painting Estimate",
    secondaryCtaLabel: "View Craft Process",
    proof: [
      { value: "3-Yr", label: "Written Craft Warranty" },
      { value: "Dust-Free", label: "HEPA Sanding Prep" },
      { value: "5.0 ★", label: "Top-Rated Local Crew" }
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
      { title: "Interior Walls, Ceilings & Trim", icon: "🎨", tag: "HEPA Dust-Free Prep", description: "Thorough drywall patching, crisp taped cut lines, HEPA sanding, and washable premium matte or eggshell coatings." },
      { title: "Exterior Siding, Brick & Decks", icon: "🏡", tag: "Weather-Shield", description: "Soft power washing, thorough scraping, oil/bonding primers, and UV-resistant architectural topcoats built for Midwest winters." },
      { title: "Factory-Smooth Cabinet Refinishing", icon: "🖌️", tag: "KCMA Enamel", description: "Degreased, disassembled, primed, and fine-finish HVLP sprayed in a dust-controlled booth for a rock-hard custom cabinet finish." }
    ],

    projects: [
      { title: "Oak Kitchen to Satin Alabaster Sprayed Cabinets", category: "Cabinets", metric: "42 Doors Sprayed", summary: "Full grain-fill prep and KCMA-rated catalyzed enamel delivering a factory-new finish." },
      { title: "Two-Story Cedar Siding & Trim Exterior Refresh", category: "Exterior", metric: "10-Yr System", summary: "Scraped, oil-primed bare cedar, caulked all joints, and sprayed two heavy finish coats." },
      { title: "Open-Concept Great Room & Stairwell Repaint", category: "Interior", metric: "Completed in 3 Days", summary: "18-ft vaulted ceilings, razor-sharp beam cut lines, and zero furniture disruption." }
    ],

    reviews: [
      { author: "Sarah & Mike T.", role: "Homeowners", rating: 5, quote: "Our 1990s oak kitchen cabinets look brand-new factory custom. Prep and masking were surgical and zero overspray anywhere." },
      { author: "Kevin W.", role: "Homeowner", rating: 5, quote: "Cut lines along our vaulted beams are razor straight. Crew communicated every morning and finished right on schedule." }
    ]
  }
};

// Dedicated agency preset for the main Krueger Web Studio hub (`web-services`)
export const AGENCY_TEMPLATE_PRESET = {
  slug: "web-services",
  category: "agency",
  label: "Web Services Studio",
  layoutStyle: "studio-slate",
  domain: "kruegerwebstudio.com",
  bizName: "Krueger Web Studio",
  tagline: "Boutique Web Design for Local Trades",
  themeMode: "dark",
  bgColor: "#090b10",
  surfaceColor: "#11151f",
  surfaceAltColor: "#161c29",
  textColor: "#f8fafc",
  mutedColor: "#9ca3af",
  borderColor: "#242c3c",
  primaryColor: "#facc15",
  accentColor: "#38bdf8",
  heroArch: "studio-split",
  serviceArch: "flat-cards-3col",
  galleryArch: "browser-grid",
  shapeLanguage: "studio-modern",
  radius: "12px",
  cardRadius: "16px",
  buttonStyle: "solid",
  cardElevation: "glass",
  headingFont: "Plus Jakarta Sans",
  bodyFont: "Inter"
};

export const ALL_DEMO_KEYS = [
  "plumbing",
  "electrical",
  "hvac",
  "cleaning",
  "landscaping",
  "roofing",
  "handyman",
  "detailing",
  "salon",
  "painting"
];

export function getTemplatePreset(slug) {
  const key = String(slug || "").trim().toLowerCase();
  const resolved = DEMO_ALIAS_MAP[key] || key;
  if (resolved === "web-services" || !resolved) return AGENCY_TEMPLATE_PRESET;
  return DEMO_TRADE_PRESETS[resolved] || AGENCY_TEMPLATE_PRESET;
}
