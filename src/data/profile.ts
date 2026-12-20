export const OPERATOR = {
  callsign: "SUNNY",
  handle: "@sunymz",
  githubHandle: "@schkj",
  role: "Software Engineer · Environmental Data Systems · IT & Discord Support",
  summary:
    "Builds APIs, monitoring dashboards, atmospheric data pipelines, web apps, and structured Discord communities.",
  socials: {
    github: "https://github.com/schkj",
    x: "https://x.com/sunymz",
    discord: "https://discord.com/users/518666205343514624",
  },
  terminalLines: [
    "OPERATOR: SUNNY // HANDLE: @sunymz // GITHUB: @schkj",
    "DOMAIN: SOFTWARE ENGINEERING, ATMOSPHERIC MONITORING & DISCORD ARCHITECTURE",
    "STACK: TYPESCRIPT, JAVASCRIPT, PYTHON, EXPRESS, MYSQL, FIREBASE, DOCKER",
    "STATUS: ACCEPTING TECH SUPPORT & DISCORD SERVER COMMISSIONS",
  ],
} as const;

export const EXPERTISE = [
  {
    code: "MOD-01",
    title: "Backend & API Development",
    description:
      "Designs and builds APIs, application backends, and data services across personal and organization systems.",
  },
  {
    code: "MOD-02",
    title: "Dashboard & Data Visualization",
    description:
      "Builds operational dashboards, charts, geospatial maps, and interactive monitoring views.",
  },
  {
    code: "MOD-03",
    title: "Data Engineering & Pipelines",
    description:
      "Converts, synchronizes, and runs QA/QC on sensor, meteorological, and air-quality time series.",
  },
  {
    code: "MOD-04",
    title: "Web & Frontend Development",
    description:
      "Develops JavaScript/TypeScript web apps, static sites, and responsive interfaces.",
  },
] as const;

export const TECHNICAL_PROFILE = [
  { area: "FRONTEND", detail: "JavaScript, TypeScript, static sites, interactive interfaces" },
  { area: "BACKEND", detail: "REST APIs, application backends, data services" },
  { area: "DATA ENG", detail: "Format conversion (MDB to SQL), sync, QA/QC pipelines" },
  { area: "VISUALIZATION", detail: "Geospatial maps, operational dashboards, charts" },
  { area: "DEPLOYMENT", detail: "Linux VPS, Docker, Nginx, GitHub Pages, Firebase" },
  { area: "COMMUNITY", detail: "Discord server architecture, moderation & automation (3+ yrs)" },
];

export interface ProjectItem {
  name: string;
  link: string;
  steam?: string;
  summary: string;
  tags: string[];
  visibility: "PUBLIC" | "PRIVATE";
}

export const NOTABLE_PROJECTS: ProjectItem[] = [
  {
    name: "Earthquake Data Visualizer",
    link: "https://github.com/schkj/earthquake-data-visualizer",
    summary:
      "Interactive map visualizing USGS earthquake locations and magnitudes from the past month.",
    tags: ["JavaScript", "Maps", "Firebase"],
    visibility: "PUBLIC",
  },
  {
    name: "LCSAQ API",
    link: "https://github.com/schkj/lcsaq-api",
    summary:
      "Backend API supporting the low-cost sensor air quality (LCSAQ) measurement system.",
    tags: ["Backend", "API", "Air Quality"],
    visibility: "PRIVATE",
  },
  {
    name: "bamdata",
    link: "https://github.com/gawbkt-org/bamdata",
    summary:
      "Operational dashboard for fetching, analyzing, and managing BAM1020 PM2.5 and PM10 data.",
    tags: ["Dashboard", "Air Quality", "PM2.5 / PM10"],
    visibility: "PUBLIC",
  },
  {
    name: "komputer-kaia",
    link: "https://github.com/Wargavi48/komputer-kaia",
    summary: "Fan site graduation project for Kanaia Asa JKT48V.",
    tags: ["Fan Site", "Community", "JKT48V"],
    visibility: "PUBLIC",
  },
  {
    name: "KTPVisualNovel",
    link: "https://github.com/Wargavi48/KTPVisualNovel",
    steam: "https://store.steampowered.com/app/3037900/WGV_Dreamcatcher/",
    summary: "Visual novel project released on Steam as WGV Dreamcatcher.",
    tags: ["Visual Novel", "Steam", "JKT48V"],
    visibility: "PUBLIC",
  },
  {
    name: "Wargavi48 Website",
    link: "https://github.com/Wargavi48/wargavi48.github.io",
    summary: "Community website for the Wargavi48 fanbase published on GitHub Pages.",
    tags: ["Community", "Web", "JKT48V"],
    visibility: "PUBLIC",
  },
];

export const ORG_WORK = [
  {
    org: "air-quality-org",
    detail:
      "Data platform, dashboard, and synchronization projects supporting atmospheric monitoring — including MDB-to-SQL tooling, the LCSAQ system, and shared organization configuration.",
  },
  {
    org: "air-quality-dashboard",
    detail:
      "Experimental meteorological dashboards, PM2.5 air-quality forecasting, and observation systems.",
  },
  {
    org: "Wargavi48",
    detail:
      "Backend services and community web platforms supporting fan-based events and engagement tools.",
  },
] as const;

export const AREAS_OF_EXPERIENCE = [
  "JavaScript Web Apps",
  "Backend & API Development",
  "Python & Data Processing",
  "Dashboard Development",
  "Data Visualization",
  "Data Synchronization",
  "Maps & Geospatial",
  "GitHub Pages & Static Sites",
  "Firebase Deployment",
  "Administrative Systems",
  "Air-Quality & Met Data",
  "Invitation & Event Apps",
  "Interactive & Entertainment",
  "Organization Shared Config",
] as const;

export const ENV_FOCUS = [
  "AOD",
  "PM2.5 / PM10",
  "Black Carbon",
  "CO & Ozone",
  "UV Index",
  "Low-Cost Sensors",
  "QA/QC & Calibration",
  "Time-Series Data",
] as const;

export const ENV_HIGHLIGHTS = [
  {
    title: "Atmospheric Observations",
    description:
      "Sun-photometer AOD measurements with continuous QA/QC for reliable monitoring data.",
  },
  {
    title: "Air Quality Analysis",
    description:
      "PM, black carbon, CO, and ozone trends examined against meteorological variables.",
  },
  {
    title: "Data & Visualization",
    description:
      "Time-series processing, dashboards, and reporting that make monitoring data readable.",
  },
] as const;

export const ENV_PROJECTS = [
  {
    title: "Pandemic-Era Air Quality Trend Mapping",
    summary:
      "Analyzed regional air quality shifts during the pandemic period to identify major pattern changes and reporting insights.",
    tags: ["Air Quality", "Time Series", "Reporting"],
    category: "RESEARCH",
  },
  {
    title: "Black Carbon and Meteorological Coupling (2013–2021)",
    summary:
      "Studied black carbon concentration variability and its relationship with meteorological factors across long-range observations.",
    tags: ["Black Carbon", "Meteorology", "Longitudinal"],
    category: "RESEARCH",
  },
  {
    title: "Low-Cost Sensor Evaluation for PM2.5 and PM10",
    summary:
      "Evaluated prototype low-cost sensors against quality expectations for particulate matter measurements and field practicality.",
    tags: ["PM2.5", "PM10", "Instrumentation"],
    category: "APPLIED",
  },
  {
    title: "CO and Ozone Analysis on Biomass Burning (2014–2023)",
    summary:
      "Investigated carbon monoxide and ozone concentration responses related to biomass burning events over a decade.",
    tags: ["CO", "Ozone", "Biomass Burning"],
    category: "RESEARCH",
  },
  {
    title: "Ultraviolet Index Prediction with Machine Learning",
    summary:
      "Built a predictive exploration workflow for UV index behavior using machine learning methods and atmospheric context.",
    tags: ["Machine Learning", "UV Index", "Forecasting"],
    category: "MODELING",
  },
  {
    title: "Sun-Photometer AOD Data Pipeline",
    summary:
      "Automated processing and quality control for Aerosol Optical Depth observations from sun-photometer networks.",
    tags: ["AOD", "Sun-Photometer", "QA/QC"],
    category: "DATA ENG",
  },
  {
    title: "Low-Cost Sensor Calibration vs Reference",
    summary:
      "Compared low-cost PM sensor responses against reference-grade instruments to assess accuracy and long-term drift.",
    tags: ["Calibration", "PM", "Reference"],
    category: "APPLIED",
  },
  {
    title: "Air Mass Back-Trajectory & Pollutant Transport",
    summary:
      "Used back-trajectory analysis to trace potential pollutant transport routes behind local concentration events.",
    tags: ["Back-Trajectory", "Transport", "Source Analysis"],
    category: "RESEARCH",
  },
] as const;

export interface CommunityServer {
  name: string;
  subtitle: string;
  est: string;
  members?: string;
  online?: string;
  guildId?: string;
  role: string;
  link?: string;
  description: string;
  tags: string[];
}

export const COMMUNITY_SERVERS: CommunityServer[] = [
  {
    name: "WARGAVI48",
    subtitle: "JKT48V Fanbase Server",
    est: "Est. Dec 2023",
    members: "936",
    online: "146",
    guildId: "1183711571222986772",
    role: "Head Admin (Server & Community Manager)",
    link: "https://wargavi48.github.io/discord",
    description:
      "Fanbase server for JKT48V. 3+ years handling community staffing, member engagement, and support across the JKT48V ecosystem.",
    tags: ["Vtuber", "Fanbase", "JKT48V"],
  },
  {
    name: "RIZUNIVERSE",
    subtitle: "Rizuka Miku's Discord Server",
    est: "Est. Jun 2024",
    members: "541",
    online: "80",
    guildId: "1255086653324660736",
    role: "Admin (Server Manager)",
    link: "https://rizuka-miku.github.io/discord",
    description:
      "Community server supporting Rizuka Miku. Long-term server management, community building, and member experience.",
    tags: ["Vtuber", "Community", "Indie Vtuber"],
  },
  {
    name: "Shinna BMKG Gowa",
    subtitle: "Shinna Faultline's Discord Server",
    est: "Est. 2024",
    role: "Admin (Server Manager)",
    description:
      "Small-scale private Discord server built for the board of Shinna Faultline's staff.",
    tags: ["Vtuber", "Community"],
  },
  {
    name: "Balai Meisyarakat",
    subtitle: "Mei Dyanira's Discord Server",
    est: "Est. Aug 2026",
    members: "368",
    online: "20",
    guildId: "1538004143015460944",
    role: "Head Admin (Server Manager)",
    link: "https://dsc.gg/meidyanira",
    description: "Community server supporting Mei Dyanira.",
    tags: ["Vtuber", "Community", "Indie Vtuber"],
  },
  {
    name: "Keluarga Basement Yami",
    subtitle: "Arikyami's Discord Server",
    est: "Est. Sep 2026",
    members: "238",
    online: "20",
    guildId: "1547512778233872456",
    role: "Head Admin (Server Manager)",
    link: "https://dsc.gg/arikyami",
    description: "Community server supporting Arikyami.",
    tags: ["Vtuber", "Community", "Indie Vtuber"],
  },
];

export const DISCORD_PACKAGES = [
  {
    id: "basic",
    name: "BASIC",
    idr: "Rp50.000",
    usd: "US$5",
    summary: "Clean, ready-to-use structure from day one for new servers.",
    highlights: "Core channel, role & welcome setup",
    features: [
      "Tidy channel & category structure (fonts + emoji)",
      "Full role setup (font + emoji)",
      "Welcome message & auto role on join",
      "Basic server activity logging",
    ],
  },
  {
    id: "standard",
    name: "STANDARD",
    idr: "Rp100.000",
    usd: "US$10",
    summary: "Small communities that want a sharper, more structured server.",
    highlights: "Basic + permissions, reaction roles, embeds, leveling & music",
    features: [
      "Everything in Basic",
      "Channel & role permissions configured",
      "Reaction roles & embed messages",
      "Member leveling system",
      "Music bot settings & configuration",
    ],
  },
  {
    id: "advanced",
    name: "ADVANCED",
    idr: "Rp150.000",
    usd: "US$15",
    summary: "Active communities needing complete moderation and automation.",
    highlights: "Standard + tickets, security, stream alerts & optimized bots",
    features: [
      "Everything in Standard",
      "Join, leave, ban & boost message automation",
      "Live stream notifications",
      "Simple security system",
      "Ticket system",
      "Activity logs & optimized bots",
    ],
  },
  {
    id: "professional",
    name: "PROFESSIONAL",
    idr: "Rp200.000",
    usd: "US$20",
    summary: "Creators, large communities, or brands seeking full branding & maintenance.",
    highlights: "Advanced + custom aesthetics, welcome banners, FAQ bot & 3-month maintenance",
    features: [
      "Everything in Advanced",
      "Custom server aesthetic (theme colors, channel names, placements)",
      "Advanced welcome system with auto welcome banner/image",
      "Auto response / FAQ bot",
      "Advanced security system & mini games bot",
      "Full server structure redesign",
      "Free maintenance for 3 months after setup",
    ],
  },
] as const;

export const OTHER_SERVICES = [
  {
    title: "Tech Support",
    idr: "Rp50.000 – Rp200.000",
    usd: "US$5 – US$20",
    billing: "Per task or session (by complexity)",
    note: "Practical help with setup, troubleshooting, software, and everyday technical issues.",
    features: [
      "Quick fixes & bot setup",
      "Troubleshooting & software help",
      "Clear, patient explanations",
      "Priority handling for complex tasks",
    ],
  },
  {
    title: "Server Rework & Management",
    idr: "Rp100.000 – Rp400.000",
    usd: "US$10 – US$40",
    billing: "One-time · ongoing management from Rp100.000/month",
    note: "Restructure an existing server to a clean standard with optional ongoing management and warranty.",
    features: [
      "Full server restructure",
      "1-month management with warranty & updates",
      "Monthly plans start from Rp100.000",
      "Priority support & 1:1 consultation",
    ],
  },
] as const;

export const PAYMENT_METHODS = ["Trakteer", "Sociabuzz", "PayPal"] as const;

export const COMMISSION_WARNINGS = [
  "All assets provided for a build or rework remain the property and responsibility of the commissioner.",
  "Tips and donations sent via supported platforms are treated as donations and cannot be refunded.",
  "General Terms of Service apply to every package before work begins.",
] as const;

export const TERMS_OF_SERVICE = [
  {
    title: "Scope of Service",
    body: "Commissions cover tech support tasks and Discord server creation or rework as listed on the Commission Board. Services are limited to what is explicitly agreed before starting.",
  },
  {
    title: "Asset Ownership",
    body: "All images, logos, emojis, and other assets supplied to complete a server remain the sole property and responsibility of the commissioner.",
  },
  {
    title: "Payments & Donations",
    body: "Payments are made through supported tipping platforms (Trakteer, Sociabuzz, or PayPal). Amounts sent as tips or donations are considered donations and cannot be refunded.",
  },
  {
    title: "Warranty & Management",
    body: "Packages that include a management period come with warranty and updates for the stated duration. Packages without a management period are delivered as-is.",
  },
  {
    title: "Order Process",
    body: "Orders are placed by contacting the creator and agreeing on package and scope. Confirmation happens before work begins, with optional free consultation first.",
  },
  {
    title: "Revision Policy",
    body: "Reasonable adjustments may be requested within an active management or warranty period. Major redesigns outside the agreed scope may be treated as a new order.",
  },
  {
    title: "Acceptable Use",
    body: "The creator reserves the right to decline or stop work on requests that are unlawful, abusive, or outside the stated service scope.",
  },
  {
    title: "General Applicability",
    body: "These terms apply to every package. By ordering a service, the commissioner agrees to the full terms listed here and on the Commission Board.",
  },
] as const;
