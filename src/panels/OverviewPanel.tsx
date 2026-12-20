import {
  Badge,
  BarChart,
  Card,
  DataGrid,
  Divider,
  Gauge,
  MagiSystemPanel,
  WireframeLoader,
} from "@mdrbx/nerv-ui";
import type { GitHubTelemetry } from "../hooks/useGitHubStats";
import type { SiteContent } from "../types/content";

type OverviewPanelProps = {
  content: SiteContent;
  github: GitHubTelemetry | null;
  githubLoading: boolean;
  githubError: string | null;
  discordOnline: number;
  discordMembers: number;
};

export default function OverviewPanel({
  content,
  github,
  githubLoading,
  githubError,
  discordOnline,
  discordMembers,
}: OverviewPanelProps) {
  const onlinePct =
    discordMembers > 0 ? Math.min(100, Math.round((discordOnline / discordMembers) * 100)) : 0;

  return (
    <div className="space-y-6">
      {/* Live Telemetry Row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card
          eyebrow="LIVE GITHUB TELEMETRY"
          title={`@${content.operator.githubUsername} LANGUAGES`}
          variant="hud"
        >
          {githubLoading ? (
            <div className="flex justify-center py-6">
              <WireframeLoader size={52} color="cyan" label="FETCHING REPOS" />
            </div>
          ) : github && github.languages.length > 0 ? (
            <div className="space-y-3">
              <BarChart
                bars={github.languages}
                color="cyan"
                height={150}
                showGrid
                showValues
                segmented
              />
              <div className="flex flex-wrap gap-1.5">
                <Badge label={`${github.publicRepos} PUBLIC REPOS`} variant="info" size="sm" />
                <Badge label={`${github.totalStars} STARS`} variant="warning" size="sm" />
              </div>
            </div>
          ) : (
            <div className="space-y-2 py-4">
              <Badge label={githubError ? "API RATE LIMITED" : "SNAPSHOT MODE"} variant="warning" size="sm" />
              <p className="text-xs text-neutral-400">
                GitHub telemetry temporarily unavailable — curated projects remain active.
              </p>
            </div>
          )}
        </Card>

        <Card
          eyebrow="LIVE DISCORD PRESENCE"
          title="COMMUNITY ACTIVITY"
          variant="hud"
        >
          <div className="flex flex-col items-center justify-center gap-2 py-2">
            <Gauge
              value={discordOnline}
              min={0}
              max={Math.max(400, discordOnline + 50)}
              label="ACTIVE ONLINE"
              unit=""
              color="green"
              size={150}
              variant="ring"
              showTicks
            />
            <div className="flex flex-wrap justify-center gap-1.5">
              <Badge label={`${discordOnline} ONLINE`} variant="success" size="sm" />
              <Badge label={`${discordMembers} TOTAL (${onlinePct}%)`} variant="info" size="sm" />
            </div>
          </div>
        </Card>

        <Card eyebrow="SYSTEM CONSENSUS" title="DOMAIN READINESS" variant="hud">
          <div className="flex h-full flex-col justify-between gap-4">
            <MagiSystemPanel
              title="OPERATOR MODULES"
              votes={[
                { name: "SOFTWARE", status: "accepted" },
                { name: "ATMOSPHERE", status: "accepted" },
                { name: "DISCORD OPS", status: "accepted" },
              ]}
            />
            <p className="text-xs text-neutral-400">
              All three operational domains online and accepting inquiries.
            </p>
          </div>
        </Card>
      </div>

      <Divider label="CORE CAPABILITIES" color="orange" />

      <div className="grid gap-4 md:grid-cols-2">
        {content.expertise.map((item) => (
          <Card key={item.code} eyebrow={item.code} title={item.title}>
            <p className="text-sm leading-relaxed text-neutral-300">{item.description}</p>
          </Card>
        ))}
      </div>

      <Divider label="TECHNICAL PROFILE" color="cyan" />

      <DataGrid
        title="CAPABILITY MATRIX"
        color="cyan"
        showIndex
        columns={[
          { key: "area", header: "DOMAIN", width: "160px", sortable: true },
          { key: "detail", header: "SPECIFICATION" },
        ]}
        data={content.technicalProfile}
      />
    </div>
  );
}
