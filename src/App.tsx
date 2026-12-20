import { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Drawer,
  EmergencyBanner,
  NervToastProvider,
  SegmentDisplay,
  StatusStamp,
  SurveillanceGrid,
  SystemDialog,
  TerminalDisplay,
  Toggle,
  useToast,
} from "@mdrbx/nerv-ui";
import type { MagiVote, SurveillanceFeed } from "@mdrbx/nerv-ui";
import { Github, RefreshCw, Twitter } from "lucide-react";
import DiscordIcon from "./components/DiscordIcon";
import {
  DomainChannelCard,
  GuildFeedTexture,
  OperatorConsensusBraid,
  PhaseRailColumn,
  displayFont,
  monoFont,
  type DomainChannelProfile,
} from "./components/SurveillanceDeck";
import { useContent } from "./hooks/useContent";
import { useDiscordStats } from "./hooks/useDiscordStats";
import { useGitHubStats } from "./hooks/useGitHubStats";
import CommissionsPanel from "./panels/CommissionsPanel";
import EnvironmentPanel from "./panels/EnvironmentPanel";
import ExperiencePanel from "./panels/ExperiencePanel";
import ProjectsPanel from "./panels/ProjectsPanel";

type DrawerKey = "projects" | "environment" | "experience" | "commissions" | null;

const DRAWER_TABS: { id: Exclude<DrawerKey, null>; label: string }[] = [
  { id: "projects", label: "CH-00 PROJECTS" },
  { id: "environment", label: "CH-01 ATMOSPHERE" },
  { id: "experience", label: "GUILD OPS" },
  { id: "commissions", label: "CH-02 COMMISSIONS" },
];

function formatWibClock(): string {
  const now = new Date();
  const wib = new Date(now.getTime() + 7 * 3600 * 1000);
  return `${String(wib.getUTCHours()).padStart(2, "0")}:${String(wib.getUTCMinutes()).padStart(2, "0")}:${String(wib.getUTCSeconds()).padStart(2, "0")}`;
}

function SurveillanceCommandDeck() {
  const { addToast } = useToast();
  const { content, source, reload: reloadContent } = useContent();
  const github = useGitHubStats(content.operator.githubUsername);
  const discord = useDiscordStats(content.communityServers);

  const [tick, setTick] = useState(0);
  const [clock, setClock] = useState(() => formatWibClock());
  const [activeDrawer, setActiveDrawer] = useState<DrawerKey>(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [tosOpen, setTosOpen] = useState(false);
  const [inspectorPortal, setInspectorPortal] = useState<HTMLDivElement | null>(null);
  const [tosPortal, setTosPortal] = useState<HTMLDivElement | null>(null);
  const [liveFx, setLiveFx] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  // Create dedicated high-z-index portal roots on document.body so centered modals
  // (Project Inspector & TOS) always stack cleanly above an open Workspace Drawer.
  useEffect(() => {
    const inspectorEl = document.createElement("div");
    inspectorEl.id = "nerv-inspector-portal";
    document.body.appendChild(inspectorEl);
    setInspectorPortal(inspectorEl);

    const tosEl = document.createElement("div");
    tosEl.id = "nerv-tos-portal";
    document.body.appendChild(tosEl);
    setTosPortal(tosEl);

    return () => {
      inspectorEl.remove();
      tosEl.remove();
    };
  }, []);

  // Lock background page scroll whenever any pop-up Drawer or Modal is open
  useEffect(() => {
    const anyOverlayOpen = activeDrawer !== null || tosOpen || inspectorOpen;
    if (!anyOverlayOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeDrawer, tosOpen, inspectorOpen]);

  // LIFO Escape key dismissal: TOS modal -> Project Inspector -> Workspace Drawer
  useEffect(() => {
    if (!tosOpen && activeDrawer === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (tosOpen) {
        setTosOpen(false);
      } else if (!inspectorOpen && activeDrawer !== null) {
        setActiveDrawer(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tosOpen, inspectorOpen, activeDrawer]);

  useEffect(() => {
    const clockTimer = window.setInterval(() => setClock(formatWibClock()), 1000);
    const tickTimer = liveFx
      ? window.setInterval(() => setTick((v) => v + 1), 1600)
      : undefined;

    return () => {
      window.clearInterval(clockTimer);
      if (tickTimer !== undefined) window.clearInterval(tickTimer);
    };
  }, [liveFx]);

  const openExternal = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSync = async () => {
    await Promise.all([reloadContent(), github.refresh(), discord.refresh()]);
    addToast({
      message: "TELEMETRY SYNCED — Refreshed content.json, GitHub repos & Discord presence.",
      variant: "info",
      duration: 3000,
    });
  };

  const repoCount = github.data?.publicRepos ?? content.notableProjects.length;
  const starCount = github.data?.totalStars ?? 0;

  const domainChannels: DomainChannelProfile[] = useMemo(
    () => [
      {
        id: "projects",
        designation: "CH-00 // SOFTWARE",
        name: "ENGINEERING",
        plug: `GITHUB @${content.operator.githubUsername.toUpperCase()}`,
        unit: "MONITOR 00",
        status: `REPOS ${repoCount}`,
        telemetry: `API · DASHBOARDS · ${starCount} STARS`,
        metricLine: `${repoCount} REPOS // ${content.notableProjects.length} CURATED`,
        theme: {
          accent: "#00F6FF",
          border: "rgba(0, 246, 255, 0.34)",
          tint: "linear-gradient(180deg, rgba(12, 74, 184, 0.34), rgba(4, 8, 24, 0.2) 38%, rgba(0, 0, 0, 0.84))",
          color: "cyan",
          backdrop: "radar",
        },
      },
      {
        id: "environment",
        designation: "CH-01 // ENV-DATA",
        name: "ATMOSPHERE",
        plug: "SENSOR QA/QC",
        unit: "MONITOR 01",
        status: `${content.envProjects.length} STUDIES`,
        telemetry: "AOD · PM2.5 · BLACK CARBON",
        metricLine: `${content.envProjects.length} RESEARCH & PIPELINE TRACKS`,
        theme: {
          accent: "#7B8DFF",
          border: "rgba(123, 141, 255, 0.34)",
          tint: "linear-gradient(180deg, rgba(28, 20, 108, 0.32), rgba(4, 8, 24, 0.16) 40%, rgba(0, 0, 0, 0.84))",
          color: "orange",
          backdrop: "wave",
        },
      },
      {
        id: "commissions",
        designation: "CH-02 // SERVICE",
        name: "COMMISSIONS",
        plug: "QUOTE BUILDER",
        unit: "MONITOR 02",
        status: "SLOTS OPEN",
        telemetry: "DISCORD SETUP · TECH SUPPORT",
        metricLine: "RP50K – RP200K // US$5 – US$20",
        theme: {
          accent: "#FF5B43",
          border: "rgba(255, 91, 67, 0.34)",
          tint: "linear-gradient(180deg, rgba(112, 26, 44, 0.3), rgba(12, 8, 18, 0.16) 40%, rgba(0, 0, 0, 0.86))",
          color: "red",
          backdrop: "grid",
        },
      },
    ],
    [content, repoCount, starCount],
  );

  const verdictIndex = tick % 3;
  const consensusVotes: MagiVote[] = [
    { name: "SOFTWARE-01", status: verdictIndex === 0 ? "accepted" : "computing" },
    { name: "ATMOSPHERE-02", status: verdictIndex === 1 ? "accepted" : "idle" },
    { name: "DISCORD-03", status: verdictIndex === 2 ? "accepted" : "computing" },
  ];

  const consensusLines: [string[], string[], string[]] = [
    [
      `github @${content.operator.githubUsername} // ${repoCount} public repos`,
      "typescript, express, mysql, docker",
      "apis & operational dashboards ready",
    ],
    [
      `${content.envProjects.length} atmospheric & air-quality tracks`,
      "sun-photometer aod & bam1020 pm2.5",
      "low-cost sensor calibration qa/qc",
    ],
    [
      `${discord.totalOnline} live online / ${discord.totalMembers} members`,
      "3+ yrs community & server ops",
      "discord setup commissions open",
    ],
  ];

  const logLines = useMemo(
    () => [
      `SYS-INIT :: operator ${content.operator.callsign} (${content.operator.handle}) online`,
      `CONTENT :: source=${source} // ${content.notableProjects.length} curated projects loaded`,
      `GITHUB :: @${content.operator.githubUsername} sync ${github.loading ? "pending" : `${repoCount} repos / ${starCount} stars`}`,
      `DISCORD :: widget relay ${discord.totalOnline} active across ${content.communityServers.length} guilds`,
      `ENV-PIPE :: aod, pm2.5/pm10, black carbon & uv-ml datasets indexed`,
      `COMMISSIONS :: basic/standard/advanced/professional tiers active`,
      `SETTLEMENT :: trakteer, sociabuzz, paypal ready // tos enforced`,
      `NODE-NET :: sonimp.com static edge gzip + immutable cache nominal`,
    ],
    [content, source, github.loading, repoCount, starCount, discord.totalOnline],
  );

  const terminalWindow = Array.from(
    { length: 7 },
    (_, index) => logLines[(tick + index) % logLines.length],
  );

  const guildTints = [
    "linear-gradient(180deg, rgba(0, 246, 255, 0.2), rgba(0,0,0,0.82))",
    "linear-gradient(180deg, rgba(255, 153, 0, 0.18), rgba(0,0,0,0.82))",
    "linear-gradient(180deg, rgba(127, 255, 159, 0.18), rgba(0,0,0,0.82))",
    "linear-gradient(180deg, rgba(255, 43, 29, 0.2), rgba(0,0,0,0.84))",
  ];

  const liveGuilds = content.communityServers.filter((s) => s.guildId).slice(0, 4);
  const surveillanceFeeds: SurveillanceFeed[] = liveGuilds.map((srv, idx) => {
    const online = (srv.guildId ? discord.liveOnline[srv.guildId] : undefined) ?? srv.online ?? 0;
    return {
      id: `GUILD-0${idx + 1}`,
      label: srv.name,
      subLabel: srv.subtitle,
      status: online > 0 ? "active" : "warning",
      children: (
        <GuildFeedTexture
          label={srv.est}
          stat={`${online} ONLINE`}
          tint={guildTints[idx % guildTints.length]}
          onClick={() => setActiveDrawer("experience")}
        />
      ),
    };
  });

  const drawerMeta: Record<
    Exclude<DrawerKey, null>,
    { title: string; color: "cyan" | "orange" | "green" }
  > = {
    projects: { title: "CH-00 // PROJECTS & LIVE GITHUB", color: "cyan" },
    environment: { title: "CH-01 // ATMOSPHERIC RESEARCH", color: "orange" },
    experience: { title: "GUILD OPS // DISCORD TELEMETRY", color: "green" },
    commissions: { title: "CH-02 // COMMISSION BUILDER", color: "orange" },
  };

  return (
    <div className="min-h-screen bg-black pb-10 text-white">
      {/* Top Tactical Header Band */}
      <div className="relative overflow-hidden border-b border-[#FF2B1D]/25">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,43,29,0.16),transparent_34%),radial-gradient(circle_at_top_right,rgba(0,246,255,0.12),transparent_28%)]" />

        <div className="relative mx-auto max-w-[1680px] px-4 py-5 sm:px-6 lg:px-8">
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_24rem] xl:items-end">
            <div>
              <div
                className="text-[10px] uppercase tracking-[0.32em] text-[#FF2B1D]/80"
                style={displayFont}
              >
                sonimp.com // operator command array
              </div>
              <h1
                className="mt-2 text-[2.2rem] uppercase leading-none tracking-[0.18em] text-[#FF9900] sm:text-[3rem] lg:text-[3.7rem]"
                style={displayFont}
              >
                {content.operator.callsign} // {content.operator.handle}
              </h1>
              <p
                className="mt-3 max-w-4xl text-[12px] leading-7 text-white/60 sm:text-[13px]"
                style={monoFont}
              >
                {content.operator.role} — {content.operator.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Button variant="primary" size="sm" onClick={() => setActiveDrawer("projects")}>
                  PROJECTS
                </Button>
                <Button variant="terminal" size="sm" onClick={() => setActiveDrawer("environment")}>
                  ATMOSPHERE
                </Button>
                <Button variant="terminal" size="sm" onClick={() => setActiveDrawer("experience")}>
                  DISCORD OPS
                </Button>
                <Button variant="danger" size="sm" onClick={() => setActiveDrawer("commissions")}>
                  COMMISSIONS
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setTosOpen(true)}>
                  TOS
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openExternal(content.operator.socials.github)}
                  aria-label="GitHub"
                >
                  <Github className="mr-1 inline h-3.5 w-3.5" />
                  GH
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openExternal(content.operator.socials.x)}
                  aria-label="X"
                >
                  <Twitter className="mr-1 inline h-3.5 w-3.5" />
                  X
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openExternal(content.operator.socials.discord)}
                  aria-label="Discord"
                >
                  <DiscordIcon size={13} className="mr-1 inline" />
                  DC
                </Button>
              </div>
            </div>

            <div className="grid gap-3">
              <div className="grid grid-cols-3 gap-3">
                <div className="border border-[#FF2B1D]/25 bg-black/60 px-3 py-2">
                  <div className="text-[8px] uppercase tracking-[0.22em] text-white/40" style={monoFont}>
                    repos
                  </div>
                  <div className="mt-1 text-2xl uppercase tracking-[0.16em] text-[#FF9900]" style={displayFont}>
                    {String(repoCount).padStart(2, "0")}
                  </div>
                </div>
                <div className="border border-[#FF2B1D]/25 bg-black/60 px-3 py-2">
                  <div className="text-[8px] uppercase tracking-[0.22em] text-white/40" style={monoFont}>
                    online
                  </div>
                  <div className="mt-1 text-2xl uppercase tracking-[0.16em] text-[#00F6FF]" style={displayFont}>
                    {discord.totalOnline}
                  </div>
                </div>
                <div className="border border-[#FF2B1D]/25 bg-black/60 px-3 py-2">
                  <div className="text-[8px] uppercase tracking-[0.22em] text-white/40" style={monoFont}>
                    wib clock
                  </div>
                  <div className="mt-1 text-sm uppercase tracking-[0.14em] text-[#7FFF9F]" style={displayFont}>
                    {clock}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border border-[#FF9900]/25 bg-black/60 px-3 py-1.5">
                <Toggle checked={liveFx} onChange={setLiveFx} label="LIVE TICK" color="orange" size="sm" />
                <Button
                  variant="terminal"
                  size="sm"
                  loading={github.loading || discord.loading}
                  onClick={handleSync}
                >
                  <RefreshCw className="mr-1 inline h-3 w-3" />
                  SYNC
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Operational Banner */}
      <EmergencyBanner
        text="SONIMP OPERATOR NET ACTIVE"
        subtext="CLICK ANY MONITOR CHANNEL OR GUILD FEED TO OPEN INTERACTIVE DOSSIER & COMMISSION BUILDER"
        severity="warning"
        visible
      />

      {/* Full-Bleed Asymmetric Console Grid */}
      <div className="mx-auto grid max-w-[1680px] gap-4 px-4 pt-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-8">
        {/* Main Wide Deck */}
        <div className="grid gap-4">
          {/* 3-Column Tall Channel Monitor Wall */}
          <section aria-label="Primary domain monitors" className="grid gap-4 xl:grid-cols-3">
            {domainChannels.map((channel, index) => (
              <DomainChannelCard
                key={channel.id}
                channel={channel}
                index={index}
                tick={tick}
                onSelect={() => setActiveDrawer(channel.id)}
              />
            ))}
          </section>

          {/* Split Telemetry Row: Consensus Braid + Signal Log Deck */}
          <section className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(19rem,0.95fr)]">
            <Card
              variant="video"
              eyebrow="operator consensus"
              title="Domain readiness braid"
              subtitle="Live status across Software Engineering, Atmospheric Science, and Discord Operations."
            >
              <OperatorConsensusBraid votes={consensusVotes} nodeLines={consensusLines} />
            </Card>

            <Card
              variant="hud"
              eyebrow="signal telemetry"
              title="Live relay & operational log"
              subtitle="Real-time GitHub, Discord widget, and runtime content.json telemetry."
            >
              <div className="grid gap-4">
                <div className="grid gap-3 xl:grid-cols-[auto_1fr_auto] xl:items-center">
                  <SegmentDisplay
                    value={discord.totalOnline}
                    format="raw"
                    digits={3}
                    size="lg"
                    color="orange"
                    label="ACTIVE"
                  />
                  <div className="border border-white/10 px-3 py-2">
                    <div className="text-[9px] uppercase tracking-[0.22em] text-white/40" style={monoFont}>
                      data feed
                    </div>
                    <div
                      className="mt-2 text-[1.05rem] uppercase tracking-[0.12em] text-[#00F6FF]"
                      style={displayFont}
                    >
                      {source === "LIVE_JSON" ? "content.json live" : "bundled fallback"}
                    </div>
                  </div>
                  <div className="border border-[#FF2B1D]/25 bg-black/70 px-3 py-2 xl:min-w-[11rem]">
                    <div className="text-[9px] uppercase tracking-[0.2em] text-white/35" style={monoFont}>
                      commissions
                    </div>
                    <div
                      className="mt-2 text-[1.4rem] uppercase leading-none tracking-[0.08em] text-[#7FFF9F]"
                      style={displayFont}
                    >
                      open
                    </div>
                    <div className="mt-2 text-[9px] uppercase tracking-[0.16em] text-white/45" style={monoFont}>
                      discord // tech support
                    </div>
                  </div>
                </div>

                <TerminalDisplay
                  title="SONIMP.LOG"
                  lines={terminalWindow}
                  color="cyan"
                  showLineNumbers
                  prompt=">"
                  maxHeight="320px"
                  className="bg-black/80"
                />
              </div>
            </Card>
          </section>

          {/* 4-Column SurveillanceGrid for Live Discord Guilds */}
          <section aria-label="Live Discord guild feeds">
            <Card
              variant="default"
              eyebrow="community array"
              title="Managed Discord guild monitors"
              subtitle="Live online presence via Discord Widget API. Click any feed to open full community operations."
            >
              <SurveillanceGrid
                feeds={surveillanceFeeds}
                columns={4}
                color="orange"
                title="DISCORD GUILD FEEDS"
                className="border-none"
              />
            </Card>
          </section>
        </div>

        {/* Right 22rem Tactical Sidebar */}
        <aside className="grid content-start gap-4">
          <Card
            variant="alert"
            eyebrow="phase bus"
            title="Domain load rails"
            subtitle="Live telemetry rails across Software, Atmospheric Data, and Discord Ops."
          >
            <div className="grid grid-cols-3 gap-2">
              <PhaseRailColumn title="SOFT" tick={tick} offset={0} />
              <PhaseRailColumn title="ENV" tick={tick} offset={1} />
              <PhaseRailColumn title="OPS" tick={tick} offset={2} />
            </div>
          </Card>

          <Card
            variant="video"
            eyebrow="operator status"
            title="Tactical clearance"
            subtitle="Dedicated status stamp & direct commission access."
          >
            <div className="grid gap-3">
              <StatusStamp
                text={tick % 5 === 0 ? "PRIORITY" : "AVAILABLE"}
                color={tick % 5 === 0 ? "orange" : "green"}
                subtitle="sonimp.com // open"
                bordered
                doubleBordered
                className="min-h-[12rem]"
              />
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-[#FF9900]/20 bg-black/60 px-3 py-2">
                  <div className="text-[8px] uppercase tracking-[0.22em] text-white/35" style={monoFont}>
                    members
                  </div>
                  <div className="mt-1 text-[1.1rem] uppercase tracking-[0.14em] text-[#FF9900]" style={displayFont}>
                    {discord.totalMembers}
                  </div>
                </div>
                <div className="border border-[#FF9900]/20 bg-black/60 px-3 py-2">
                  <div className="text-[8px] uppercase tracking-[0.22em] text-white/35" style={monoFont}>
                    studies
                  </div>
                  <div className="mt-1 text-[1.1rem] uppercase tracking-[0.14em] text-[#7FFF9F]" style={displayFont}>
                    0{content.envProjects.length}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="primary" size="sm" fullWidth onClick={() => setActiveDrawer("commissions")}>
                  QUOTE
                </Button>
                <Button variant="terminal" size="sm" fullWidth onClick={() => setTosOpen(true)}>
                  TERMS
                </Button>
              </div>
            </div>
          </Card>
        </aside>
      </div>

      {/* Interactive Slide-Out Workspace Drawer */}
      <Drawer
        open={activeDrawer !== null}
        onClose={() => setActiveDrawer(null)}
        side="right"
        width="min(94vw, 840px)"
        title={activeDrawer ? drawerMeta[activeDrawer].title : ""}
        color={activeDrawer ? drawerMeta[activeDrawer].color : "orange"}
        className="shadow-[-16px_0_48px_rgba(0,0,0,0.85)]"
      >
        {/* In-Drawer Quick Channel Switcher + TOS trigger */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-nerv-mid-gray/60 pb-3">
          <div className="flex flex-wrap gap-1.5">
            {DRAWER_TABS.map((tab) => (
              <Button
                key={tab.id}
                variant={activeDrawer === tab.id ? "primary" : "ghost"}
                size="sm"
                onClick={() => setActiveDrawer(tab.id)}
              >
                {tab.label}
              </Button>
            ))}
          </div>
          <Button variant="terminal" size="sm" onClick={() => setTosOpen(true)}>
            TOS
          </Button>
        </div>

        {activeDrawer === "projects" && (
          <ProjectsPanel
            content={content}
            liveRepos={github.data?.repos ?? []}
            githubLoading={github.loading}
            inspectorPortal={inspectorPortal}
            onInspectorChange={setInspectorOpen}
          />
        )}
        {activeDrawer === "environment" && <EnvironmentPanel content={content} />}
        {activeDrawer === "experience" && (
          <ExperiencePanel
            content={content}
            liveOnline={discord.liveOnline}
            totalOnline={discord.totalOnline}
            totalMembers={discord.totalMembers}
            loading={discord.loading}
            onRefresh={discord.refresh}
          />
        )}
        {activeDrawer === "commissions" && (
          <CommissionsPanel content={content} onOpenTos={() => setTosOpen(true)} />
        )}
      </Drawer>

      {/* Terms of Service Centered Modal (portaled at z-85 above open Drawers) */}
      <SystemDialog
        open={tosOpen}
        title="COMMISSION TERMS OF SERVICE"
        severity="warning"
        acceptText="CONTACT ON DISCORD"
        declineText="CLOSE"
        onAccept={() => {
          setTosOpen(false);
          openExternal(content.operator.socials.discord);
        }}
        onDecline={() => setTosOpen(false)}
        onClose={() => setTosOpen(false)}
        showHazardStripes
        portalContainer={tosPortal}
        className="!max-w-2xl shadow-[0_0_48px_rgba(255,153,0,0.22)]"
      >
        <div className="space-y-3 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-nerv-orange/25 pb-2.5">
            <div className="flex items-center gap-2">
              <Badge label="8 CLAUSES" variant="warning" size="sm" />
              <span className="text-[11px] text-neutral-300" style={monoFont}>
                Applies to every commission & support order.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setTosOpen(false)}
              aria-label="Close Terms of Service"
              className="border border-nerv-mid-gray bg-black px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-nerv-orange transition-colors hover:border-nerv-orange hover:bg-nerv-dark-gray"
              style={monoFont}
            >
              [X] ESC
            </button>
          </div>

          <div className="grid max-h-[54vh] gap-2.5 overflow-y-auto pr-1.5 sm:grid-cols-2">
            {content.termsOfService.map((clause, idx) => (
              <div
                key={clause.title}
                className="border border-nerv-orange/30 bg-nerv-panel p-3"
              >
                <p
                  className="mb-1 text-xs font-bold uppercase tracking-wider text-nerv-orange"
                  style={displayFont}
                >
                  0{idx + 1}. {clause.title}
                </p>
                <p className="text-xs leading-relaxed text-neutral-300" style={monoFont}>
                  {clause.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SystemDialog>
    </div>
  );
}

export default function App() {
  return (
    <NervToastProvider>
      <SurveillanceCommandDeck />
    </NervToastProvider>
  );
}
