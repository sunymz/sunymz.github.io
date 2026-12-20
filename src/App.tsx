import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Divider,
  HexGridBackground,
  MonitorOverlay,
  NavigationTabs,
  NervToastProvider,
  SegmentDisplay,
  SystemDialog,
  TargetingContainer,
  TerminalDisplay,
  Toggle,
  useToast,
} from "@mdrbx/nerv-ui";
import { Github, RefreshCw, Twitter } from "lucide-react";
import DiscordIcon from "./components/DiscordIcon";
import { useContent } from "./hooks/useContent";
import { useDiscordStats } from "./hooks/useDiscordStats";
import { useGitHubStats } from "./hooks/useGitHubStats";
import CommissionsPanel from "./panels/CommissionsPanel";
import EnvironmentPanel from "./panels/EnvironmentPanel";
import ExperiencePanel from "./panels/ExperiencePanel";
import OverviewPanel from "./panels/OverviewPanel";
import ProjectsPanel from "./panels/ProjectsPanel";

type TabId = "overview" | "projects" | "environment" | "experience" | "commissions";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "OVERVIEW" },
  { id: "projects", label: "PROJECTS" },
  { id: "environment", label: "ENVIRONMENT" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "commissions", label: "COMMISSIONS" },
];

function getWibSecondsOfDay(): number {
  const now = new Date();
  const wibMs = now.getTime() + 7 * 3600 * 1000;
  const wib = new Date(wibMs);
  return wib.getUTCHours() * 3600 + wib.getUTCMinutes() * 60 + wib.getUTCSeconds();
}

function CommandCenter() {
  const { addToast } = useToast();
  const { content, source, reload: reloadContent } = useContent();
  const github = useGitHubStats(content.operator.githubUsername);
  const discord = useDiscordStats(content.communityServers);

  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [tosOpen, setTosOpen] = useState(false);
  const [wibSeconds, setWibSeconds] = useState<number>(() => getWibSecondsOfDay());
  const [hudFx, setHudFx] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWibSeconds(getWibSecondsOfDay());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const openExternal = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSyncAll = async () => {
    await Promise.all([reloadContent(), github.refresh(), discord.refresh()]);
    addToast({
      message: "TELEMETRY SYNCHRONIZED — Refreshed content.json, GitHub repos & Discord presence.",
      variant: "info",
      duration: 3000,
    });
  };

  return (
    <div className="relative min-h-screen bg-black text-neutral-100">
      {hudFx && (
        <>
          <HexGridBackground
            color="#ff9900"
            opacity={0.05}
            hexSize={44}
            animated={false}
            className="pointer-events-none fixed inset-0 z-0"
          />
          <MonitorOverlay
            color="orange"
            opacity={0.08}
            density="sparse"
            animated={false}
            className="pointer-events-none fixed inset-0 z-0"
          />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Operational Console Bar */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-orange-500/40 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-lg font-bold tracking-widest text-orange-400">
              {content.operator.callsign} // {content.operator.handle}
            </span>
            <Badge label="ONLINE" variant="success" size="sm" />
            <Badge
              label={source === "LIVE_JSON" ? "JSON LIVE" : "JSON CACHED"}
              variant="info"
              size="sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="hidden sm:block">
              <SegmentDisplay
                value={wibSeconds}
                format="H:MM:SS"
                color="orange"
                size="sm"
                label="WIB UTC+7"
                blinkSeparator={hudFx}
              />
            </div>

            <Toggle
              checked={hudFx}
              onChange={setHudFx}
              label="HUD FX"
              color="orange"
              size="sm"
            />

            <Button
              variant="terminal"
              size="sm"
              loading={github.loading || discord.loading}
              onClick={handleSyncAll}
              aria-label="Sync live telemetry"
            >
              <RefreshCw className="mr-1 inline h-3.5 w-3.5" />
              SYNC
            </Button>
          </div>
        </header>

        {/* Operator Hero Strip */}
        <section
          aria-label="Operator profile"
          className="mb-6 grid gap-4 lg:grid-cols-[1.15fr_1fr]"
        >
          <TargetingContainer label="OPERATOR DOSSIER // SONIMP.COM" color="orange">
            <div className="flex h-full flex-col justify-between bg-neutral-950/90 p-5">
              <div>
                <h1 className="mb-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  sunny <span className="text-orange-400">({content.operator.handle})</span>
                </h1>
                <p className="mb-3 text-xs uppercase tracking-wider text-cyan-400">
                  {content.operator.role}
                </p>
                <p className="text-sm leading-relaxed text-neutral-300">
                  {content.operator.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Button variant="primary" size="sm" onClick={() => setActiveTab("projects")}>
                  EXPLORE PROJECTS
                </Button>
                <Button variant="terminal" size="sm" onClick={() => setActiveTab("commissions")}>
                  QUOTE BUILDER
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openExternal(content.operator.socials.github)}
                  aria-label="GitHub profile"
                >
                  <Github className="mr-1 inline h-3.5 w-3.5" />
                  GITHUB
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openExternal(content.operator.socials.x)}
                  aria-label="X profile"
                >
                  <Twitter className="mr-1 inline h-3.5 w-3.5" />
                  X
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openExternal(content.operator.socials.discord)}
                  aria-label="Discord profile"
                >
                  <DiscordIcon size={14} className="mr-1 inline" />
                  DISCORD
                </Button>
              </div>
            </div>
          </TargetingContainer>

          <TerminalDisplay
            title="LIVE SYSTEM BRIEF"
            color="green"
            prompt=">"
            typewriter={hudFx}
            typeSpeed={18}
            lineDelay={180}
            showCursor={hudFx}
            lines={[
              ...content.operator.terminalLines,
              `LIVE REPOS: ${github.data ? github.data.publicRepos : "..."} // GUILDS ONLINE: ${discord.totalOnline}`,
            ]}
          />
        </section>

        {/* Primary Tabbed Navigation */}
        <section aria-label="Console sections">
          <div className="mb-6 overflow-x-auto">
            <NavigationTabs
              tabs={TABS}
              activeTab={activeTab}
              onTabChange={(id) => setActiveTab(id as TabId)}
              color="orange"
            />
          </div>

          <main>
            {activeTab === "overview" && (
              <OverviewPanel
                content={content}
                github={github.data}
                githubLoading={github.loading}
                githubError={github.error}
                discordOnline={discord.totalOnline}
                discordMembers={discord.totalMembers}
              />
            )}
            {activeTab === "projects" && (
              <ProjectsPanel
                content={content}
                liveRepos={github.data?.repos ?? []}
                githubLoading={github.loading}
              />
            )}
            {activeTab === "environment" && <EnvironmentPanel content={content} />}
            {activeTab === "experience" && (
              <ExperiencePanel
                content={content}
                liveOnline={discord.liveOnline}
                totalOnline={discord.totalOnline}
                totalMembers={discord.totalMembers}
                loading={discord.loading}
                onRefresh={discord.refresh}
              />
            )}
            {activeTab === "commissions" && (
              <CommissionsPanel content={content} onOpenTos={() => setTosOpen(true)} />
            )}
          </main>
        </section>

        {/* Footer */}
        <footer className="mt-12">
          <Divider color="orange" />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
            <span>
              &copy; {new Date().getFullYear()} {content.operator.callsign} (
              {content.operator.handle}) · sonimp.com
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={content.operator.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400"
              >
                GitHub
              </a>
              <a
                href={content.operator.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400"
              >
                X
              </a>
              <a
                href={content.operator.socials.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400"
              >
                Discord
              </a>
              <button
                type="button"
                onClick={() => setTosOpen(true)}
                className="uppercase hover:text-orange-400"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Terms of Service SystemDialog */}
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
      >
        <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1 text-left">
          <p className="text-xs text-neutral-300">
            General terms apply to every commission package. Please review before placing an order.
          </p>
          {content.termsOfService.map((clause, idx) => (
            <div key={clause.title} className="border border-orange-500/30 bg-black/70 p-3">
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-orange-400">
                0{idx + 1}. {clause.title}
              </p>
              <p className="text-xs leading-relaxed text-neutral-300">{clause.body}</p>
            </div>
          ))}
        </div>
      </SystemDialog>
    </div>
  );
}

export default function App() {
  return (
    <NervToastProvider>
      <CommandCenter />
    </NervToastProvider>
  );
}
