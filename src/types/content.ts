export interface ProjectItem {
  name: string;
  link: string;
  steam?: string;
  summary: string;
  tags: string[];
  visibility: "PUBLIC" | "PRIVATE";
}

export interface CommunityServer {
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

export interface DiscordPackage {
  id: string;
  name: string;
  idrAmount: number;
  usdAmount: number;
  summary: string;
  highlights: string;
  features: string[];
}

export interface CommissionAddon {
  id: string;
  label: string;
  idrAmount: number;
  usdAmount: number;
}

export interface SiteContent {
  operator: {
    callsign: string;
    handle: string;
    githubUsername: string;
    githubHandle: string;
    role: string;
    summary: string;
    socials: {
      github: string;
      x: string;
      discord: string;
    };
    terminalLines: string[];
  };
  expertise: { code: string; title: string; description: string }[];
  technicalProfile: { area: string; detail: string }[];
  notableProjects: ProjectItem[];
  orgWork: { org: string; detail: string }[];
  areasOfExperience: string[];
  envFocus: string[];
  envHighlights: { title: string; description: string }[];
  envProjects: {
    title: string;
    summary: string;
    tags: string[];
    category: string;
  }[];
  communityServers: CommunityServer[];
  discordPackages: DiscordPackage[];
  commissionAddons: CommissionAddon[];
  otherServices: {
    title: string;
    idr: string;
    usd: string;
    billing: string;
    note: string;
    features: string[];
  }[];
  paymentMethods: string[];
  commissionWarnings: string[];
  termsOfService: { title: string; body: string }[];
}
