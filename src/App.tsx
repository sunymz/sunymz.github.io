import { useState } from "react";
import {
  Badge,
  Button,
  Divider,
  MonitorOverlay,
  NavigationTabs,
  SystemDialog,
  TerminalDisplay,
} from "@mdrbx/nerv-ui";
import { Github, Twitter } from "lucide-react";
import DiscordIcon from "./components/DiscordIcon";
import { OPERATOR, TERMS_OF_SERVICE } from "./data/profile";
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

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [tosOpen, setTosOpen] = useState(false);

  const openExternal = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative min-h-screen bg-black text-neutral-100">
      <MonitorOverlay
        color="orange"
        opacity={0.07}
        density="sparse"
        animated={false}
        className="pointer-events-none fixed inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Console Bar */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-orange-500/40 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-lg font-bold tracking-widest text-orange-400">
              {OPERATOR.callsign} // {OPERATOR.handle}
            </span>
            <Badge label="ONLINE" variant="success" size="sm" />
          </div>

          <nav aria-label="External links" className="flex flex-wrap items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openExternal(OPERATOR.socials.github)}
              aria-label="GitHub profile"
            >
              <Github className="mr-1.5 inline h-3.5 w-3.5" />
              GITHUB
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openExternal(OPERATOR.socials.x)}
              aria-label="X profile"
            >
              <Twitter className="mr-1.5 inline h-3.5 w-3.5" />
              X
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openExternal(OPERATOR.socials.discord)}
              aria-label="Discord profile"
            >
              <DiscordIcon size={14} className="mr-1.5 inline" />
              DISCORD
            </Button>
            <Button variant="terminal" size="sm" onClick={() => setTosOpen(true)}>
              TOS
            </Button>
          </nav>
        </header>

        {/* Operator Summary Strip */}
        <section aria-label="Operator profile" className="mb-6 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-between border border-orange-500/40 bg-neutral-950 p-5">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-orange-400">
                OPERATOR DOSSIER // SONIMP.COM
              </p>
              <h1 className="mb-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                sunny <span className="text-orange-400">({OPERATOR.handle})</span>
              </h1>
              <p className="mb-3 text-xs uppercase tracking-wider text-cyan-400">
                {OPERATOR.role}
              </p>
              <p className="text-sm leading-relaxed text-neutral-300">{OPERATOR.summary}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button variant="primary" size="sm" onClick={() => setActiveTab("projects")}>
                VIEW PROJECTS
              </Button>
              <Button variant="terminal" size="sm" onClick={() => setActiveTab("commissions")}>
                COMMISSION BOARD
              </Button>
            </div>
          </div>

          <TerminalDisplay
            title="SYSTEM BRIEF"
            color="green"
            prompt=">"
            showCursor={false}
            lines={[...OPERATOR.terminalLines]}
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
            {activeTab === "overview" && <OverviewPanel />}
            {activeTab === "projects" && <ProjectsPanel />}
            {activeTab === "environment" && <EnvironmentPanel />}
            {activeTab === "experience" && <ExperiencePanel />}
            {activeTab === "commissions" && (
              <CommissionsPanel onOpenTos={() => setTosOpen(true)} />
            )}
          </main>
        </section>

        {/* Footer */}
        <footer className="mt-12">
          <Divider color="orange" />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
            <span>
              &copy; {new Date().getFullYear()} {OPERATOR.callsign} ({OPERATOR.handle}) ·
              sonimp.com
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={OPERATOR.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400"
              >
                GitHub
              </a>
              <a
                href={OPERATOR.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400"
              >
                X
              </a>
              <a
                href={OPERATOR.socials.discord}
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
          openExternal(OPERATOR.socials.discord);
        }}
        onDecline={() => setTosOpen(false)}
        onClose={() => setTosOpen(false)}
        showHazardStripes
      >
        <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1 text-left">
          <p className="text-xs text-neutral-300">
            General terms apply to every commission package. Please review before placing an order.
          </p>
          {TERMS_OF_SERVICE.map((clause, idx) => (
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
