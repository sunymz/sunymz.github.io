export interface ExpertiseItem {
  title: string;
  description: string;
  icon: "server" | "chart" | "database" | "code";
}

export interface ProjectItem {
  name: string;
  link: string;
  steam?: string;
  summary: string;
  tags: string[];
}

export interface OrgWorkItem {
  org: string;
  detail: string;
}

export interface TechnicalSpecItem {
  label: string;
  detail: string;
}

export interface EnvPillarItem {
  title: string;
  description: string;
  icon: "radar" | "flask" | "chart";
}

export interface EnvProjectItem {
  title: string;
  summary: string;
  tags: string[];
  category: "Research Topic" | "Applied Project" | "Modeling Project" | "Data Engineering";
}

export interface CommunityServerItem {
  name: string;
  subtitle: string;
  est: string;
  members?: number;
  online?: number;
  guildId?: string;
  role: string;
  link?: string;
  description: string;
  tags: string[];
}

export interface DiscordPackageItem {
  name: string;
  price: string;
  usd: string;
  note: string;
  featured?: boolean;
  features: string[];
}

export interface OtherServiceItem {
  title: string;
  price: string;
  usd: string;
  billing: string;
  note: string;
  features: string[];
}

export interface TosClauseItem {
  title: string;
  body: string;
}

export const SOCIAL_LINKS = {
  github: "https://github.com/schkj",
  x: "https://x.com/sunymz",
  discord: "https://discord.com/users/518666205343514624",
} as const;

export const EXPERTISE: ExpertiseItem[] = [
  {
    icon: "server",
    title: "Backend & API Development",
    description: "Designs and builds APIs, application backends, and reliable data services.",
  },
  {
    icon: "chart",
    title: "Dashboard & Data Visualization",
    description: "Builds operational dashboards, charts, maps, and interactive visualizations.",
  },
  {
    icon: "database",
    title: "Data Engineering & Pipelines",
    description: "Converts, synchronizes, validates, and processes data across systems.",
  },
  {
    icon: "code",
    title: "Web & Frontend Development",
    description: "Develops TypeScript/JavaScript web apps, static sites, and responsive interfaces.",
  },
];

export const RANKED_STRENGTHS: string[] = [
  "Backend & API development across personal and organization projects",
  "Dashboard and data visualization for operational monitoring systems",
  "Data engineering: conversion, synchronization, and automated processing",
  "Air-quality and meteorological data pipelines & sensor QA/QC",
  "Professional Discord server setup, management & community architecture",
];

export const NOTABLE_PROJECTS: ProjectItem[] = [
  {
    name: "Earthquake Data Visualizer",
    link: "https://github.com/schkj/earthquake-data-visualizer",
    summary:
      "Interactive map visualizing USGS earthquake locations and magnitudes from the past month.",
    tags: ["JavaScript", "Maps", "Firebase"],
  },
  {
    name: "LCSAQ API (private)",
    link: "https://github.com/schkj/lcsaq-api",
    summary:
      "Backend API supporting the low-cost sensor air quality (LCSAQ) measurement system.",
    tags: ["Backend", "API", "Air Quality"],
  },
  {
    name: "bamdata",
    link: "https://github.com/gawbkt-org/bamdata",
    summary:
      "Dashboard for fetching, analyzing, and managing operational BAM1020 PM2.5 and PM10 observations.",
    tags: ["Dashboard", "Air Quality", "PM2.5 / PM10"],
  },
  {
    name: "komputer-kaia",
    link: "https://github.com/Wargavi48/komputer-kaia",
    summary: "Fan site graduation project for Kanaia Asa JKT48V.",
    tags: ["Fan Site", "Community", "JKT48V"],
  },
  {
    name: "KTPVisualNovel",
    link: "https://github.com/Wargavi48/KTPVisualNovel",
    steam: "https://store.steampowered.com/app/3037900/WGV_Dreamcatcher/",
    summary: "Visual novel project released on Steam as WGV Dreamcatcher.",
    tags: ["Visual Novel", "Steam", "JKT48V"],
  },
  {
    name: "Wargavi48 Website",
    link: "https://github.com/Wargavi48/wargavi48.github.io",
    summary: "Community website for the Wargavi48 fanbase, published on GitHub Pages.",
    tags: ["Community", "Web", "JKT48V"],
  },
];

export const ORG_WORK: OrgWorkItem[] = [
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
];

export const TECHNICAL_PROFILE: TechnicalSpecItem[] = [
  { label: "Frontend", detail: "JavaScript, static websites, and interactive interfaces" },
  { label: "Backend", detail: "APIs, application backends, and data services" },
  { label: "Data", detail: "Data conversion, synchronization, and processing" },
  { label: "Visualization", detail: "Maps, dashboards, charts, and word clouds" },
  { label: "Deployment", detail: "Linux VPS, GitHub Pages, and Firebase" },
  { label: "Collaboration", detail: "Personal, private, organization, and shared projects" },
];

export const AREAS_OF_EXPERIENCE: string[] = [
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
  "Organization-Level Shared Config",
];

export const ENV_FOCUS_TAGS: string[] = [
  "AOD",
  "PM2.5 / PM10",
  "Black Carbon",
  "CO & Ozone",
  "UV Index",
  "Low-Cost Sensors",
  "QA/QC & Calibration",
  "Time-Series Data",
];

export const ENV_PILLARS: EnvPillarItem[] = [
  {
    icon: "radar",
    title: "Atmospheric Observations",
    description:
      "Sun-photometer AOD measurements with continuous QA/QC for reliable monitoring data.",
  },
  {
    icon: "flask",
    title: "Air Quality Analysis",
    description:
      "PM, black carbon, CO, and ozone trends examined against meteorological variables.",
  },
  {
    icon: "chart",
    title: "Data & Visualization",
    description:
      "Time-series processing, dashboards, and reporting that make monitoring data readable.",
  },
];

export const ENV_PROJECTS: EnvProjectItem[] = [
  {
    title: "Pandemic-Era Air Quality Trend Mapping",
    summary:
      "Analyzed regional air quality shifts during the pandemic period to identify major pattern changes and reporting insights.",
    tags: ["Air Quality", "Time Series", "Reporting"],
    category: "Research Topic",
  },
  {
    title: "Black Carbon and Meteorological Coupling (2013–2021)",
    summary:
      "Studied black carbon concentration variability and its relationship with meteorological factors across long-range observations.",
    tags: ["Black Carbon", "Meteorology", "Longitudinal Study"],
    category: "Research Topic",
  },
  {
    title: "Low-Cost Sensor Performance Evaluation for PM2.5 and PM10",
    summary:
      "Evaluated prototype low-cost sensors against quality expectations for particulate matter measurements and field practicality.",
    tags: ["PM2.5", "PM10", "Instrumentation"],
    category: "Applied Project",
  },
  {
    title: "CO and Ozone Analysis on Biomass Burning Influence (2014–2023)",
    summary:
      "Investigated carbon monoxide and ozone concentration responses related to biomass burning events over a decade.",
    tags: ["CO", "Ozone", "Biomass Burning"],
    category: "Research Topic",
  },
  {
    title: "Ultraviolet Index Prediction with Machine Learning",
    summary:
      "Built a predictive exploration workflow for UV index behavior using machine learning methods and atmospheric context.",
    tags: ["Machine Learning", "UV Index", "Forecasting"],
    category: "Modeling Project",
  },
  {
    title: "Sun-Photometer AOD Data Pipeline",
    summary:
      "Automated processing and quality control for Aerosol Optical Depth observations from sun-photometer networks.",
    tags: ["AOD", "Sun-Photometer", "QA/QC"],
    category: "Data Engineering",
  },
  {
    title: "Low-Cost Sensor Calibration vs Reference",
    summary:
      "Compared low-cost PM sensor responses against reference-grade instruments to assess accuracy and long-term drift.",
    tags: ["Calibration", "PM", "Reference"],
    category: "Applied Project",
  },
  {
    title: "Air Mass Back-Trajectory & Pollutant Transport",
    summary:
      "Used back-trajectory analysis to trace potential pollutant transport routes behind local concentration events.",
    tags: ["Back-Trajectory", "Transport", "Source Analysis"],
    category: "Research Topic",
  },
];

export const COMMUNITY_SERVERS: CommunityServerItem[] = [
  {
    name: "WARGAVI48",
    subtitle: "JKT48V Fanbase Server",
    est: "Est. Dec 2023",
    members: 936,
    online: 146,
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
    members: 541,
    online: 80,
    guildId: "1255086653324660736",
    role: "Admin (Server Manager)",
    link: "https://rizuka-miku.github.io/discord",
    description:
      "Community server supporting Rizuka Miku. Long-term server management, community building, and a warm member experience.",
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
    members: 368,
    online: 20,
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
    members: 238,
    online: 20,
    guildId: "1547512778233872456",
    role: "Head Admin (Server Manager)",
    link: "https://dsc.gg/arikyami",
    description: "Community server supporting Arikyami.",
    tags: ["Vtuber", "Community", "Indie Vtuber"],
  },
];

export const DISCORD_PACKAGES: DiscordPackageItem[] = [
  {
    name: "BASIC",
    price: "Rp50.000",
    usd: "US$5",
    note: "Clean, ready-to-use server foundation from day one.",
    features: [
      "Tidy channel & category structure (fonts + emoji)",
      "Full role setup (font + emoji)",
      "Welcome message & auto role on join",
      "Basic server activity logging",
    ],
  },
  {
    name: "STANDARD",
    price: "Rp100.000",
    usd: "US$10",
    note: "Polished permissions and engagement tools for growing communities.",
    features: [
      "Everything in the Basic package",
      "Channel & role permissions configured",
      "Reaction roles & embed messages",
      "Member leveling system",
      "Music bot settings & configuration",
    ],
  },
  {
    name: "ADVANCED",
    price: "Rp150.000",
    usd: "US$15",
    note: "Complete moderation, ticketing, and notification automation.",
    features: [
      "Everything in the Standard package",
      "Join, leave, ban & boost message automation",
      "Live stream notifications",
      "Simple security system",
      "Ticket system & activity logs",
      "Optimized bot configuration",
    ],
  },
  {
    name: "PROFESSIONAL",
    price: "Rp200.000",
    usd: "US$20",
    featured: true,
    note: "Full custom branding, advanced security, and 3 months maintenance.",
    features: [
      "Everything in the Advanced package",
      "Custom server aesthetic (colors, naming, layout)",
      "Advanced welcome system with auto banner/image",
      "Auto response / FAQ & mini games bots",
      "Advanced security system",
      "Full professional layout redesign",
      "Free maintenance for 3 months after setup",
    ],
  },
];

export const OTHER_SERVICES: OtherServiceItem[] = [
  {
    title: "Tech Support",
    price: "Rp50.000 – Rp200.000",
    usd: "US$5 – US$20",
    billing: "Per task or session",
    note: "Practical help with setup, troubleshooting, software, and everyday technical issues — priced by complexity.",
    features: [
      "Quick fixes & bot setup",
      "Troubleshooting & software help",
      "Clear, patient explanations",
      "Priority handling for complex tasks",
    ],
  },
  {
    title: "Server Rework & Management",
    price: "Rp100.000 – Rp400.000",
    usd: "US$10 – US$40",
    billing: "One-time · management from Rp100.000/month",
    note: "Restructure an existing server to a clean standard, with optional ongoing management, warranty, and updates.",
    features: [
      "Full server restructure",
      "1-month management with warranty & updates",
      "Monthly plans starting from Rp100.000",
      "Priority support & 1:1 consultation",
    ],
  },
];

export const PAYMENT_METHODS: string[] = ["Trakteer", "Sociabuzz", "PayPal"];

export const COMMISSION_NOTES: string[] = [
  "All assets provided to complete a server build or rework remain the property and responsibility of the commissioner.",
  "Tips and donations sent through payment platforms are treated as donations and cannot be refunded.",
  "General terms of service apply to every package before work begins.",
];

export const TOS_CLAUSES: TosClauseItem[] = [
  {
    title: "Scope of Service",
    body: "Commissions cover tech support tasks and Discord server creation or rework, as described on the Commission Board. Services are limited to what is explicitly agreed before starting.",
  },
  {
    title: "Asset Ownership",
    body: "All images, logos, emojis, and other assets supplied to complete a server remain the sole property and responsibility of the commissioner. The server is built on top of those assets and does not transfer their ownership.",
  },
  {
    title: "Payments & Donations",
    body: "Payments are made through supported tipping platforms (such as Trakteer, Sociabuzz, or PayPal). Amounts sent as tips or donations are considered donations and cannot be refunded.",
  },
  {
    title: "Warranty & Management",
    body: "Packages that include a management period come with warranty and updates for the stated duration (such as 3 months or 1 month). Packages without a management period are delivered as-is with no warranty or updates.",
  },
  {
    title: "Order Process",
    body: "Orders are placed by contacting the creator and agreeing on the package and scope. Confirmation happens before any work begins, and questions can be raised during a free consultation step.",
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
];
