import {
  Badge,
  Button,
  Card,
  Gauge,
  SyncProgressBar,
  useToast,
} from "@mdrbx/nerv-ui";
import { ExternalLink, RefreshCw } from "lucide-react";
import type { SiteContent } from "../types/content";

type ExperiencePanelProps = {
  content: SiteContent;
  liveOnline: Record<string, number>;
  totalOnline: number;
  totalMembers: number;
  loading: boolean;
  onRefresh: () => Promise<void>;
};

export default function ExperiencePanel({
  content,
  liveOnline,
  totalOnline,
  totalMembers,
  loading,
  onRefresh,
}: ExperiencePanelProps) {
  const { addToast } = useToast();

  const handleRefresh = async () => {
    await onRefresh();
    addToast({
      message: `DISCORD TELEMETRY SYNCED — ${totalOnline} active users across monitored guilds.`,
      variant: "success",
      duration: 3000,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
        <Card
          eyebrow="3+ YEARS ACTIVE"
          title="COMMUNITY & DISCORD SERVER OPERATIONS"
          variant="hud"
          footer={
            <Button variant="terminal" size="sm" loading={loading} onClick={handleRefresh}>
              <RefreshCw className="mr-1.5 inline h-3.5 w-3.5" />
              SYNC LIVE PRESENCE
            </Button>
          }
        >
          <p className="text-sm leading-relaxed text-neutral-300">
            Server architecture, moderation tooling, staffing, and community operations across
            JKT48V fanbases, indie VTuber servers, and automation workspaces. Live online presence
            updates automatically every 60 seconds via Discord Widget API.
          </p>
        </Card>

        <Card eyebrow="AGGREGATE" title="ONLINE NOW" variant="hud">
          <div className="flex justify-center">
            <Gauge
              value={totalOnline}
              min={0}
              max={Math.max(400, totalOnline + 50)}
              label="PRESENCE"
              color="green"
              size={140}
              variant="ring"
              showTicks
            />
          </div>
          <p className="mt-2 text-center text-xs text-neutral-400">
            {totalOnline} / {totalMembers} TOTAL MEMBERS
          </p>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {content.communityServers.map((srv) => {
          const live = srv.guildId !== undefined ? liveOnline[srv.guildId] : undefined;
          const onlineCount = live ?? srv.online;
          const ratio =
            srv.members && onlineCount
              ? Math.min(100, Math.round((onlineCount / srv.members) * 100))
              : 0;

          return (
            <Card
              key={srv.name}
              eyebrow={srv.est}
              title={srv.name}
              subtitle={srv.subtitle}
              footer={
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {srv.tags.map((tag) => (
                      <Badge key={tag} label={tag} variant="default" size="sm" />
                    ))}
                  </div>
                  {srv.link && (
                    <Button
                      variant="terminal"
                      size="sm"
                      onClick={() => window.open(srv.link, "_blank", "noopener,noreferrer")}
                    >
                      JOIN <ExternalLink className="ml-1 inline h-3 w-3" />
                    </Button>
                  )}
                </div>
              }
            >
              <div className="mb-3 flex flex-wrap gap-2">
                {srv.members && (
                  <Badge label={`${srv.members} MEMBERS`} variant="info" size="sm" />
                )}
                {onlineCount !== undefined && (
                  <Badge
                    label={`${onlineCount} ONLINE${live !== undefined ? " (LIVE)" : ""}`}
                    variant="success"
                    size="sm"
                  />
                )}
              </div>

              {srv.members && onlineCount !== undefined && (
                <div className="mb-3">
                  <SyncProgressBar
                    value={ratio}
                    label="ACTIVE RATIO"
                    showPercentage
                    blocks={16}
                    blockHeight={10}
                  />
                </div>
              )}

              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-orange-400">
                {srv.role}
              </p>
              <p className="text-sm leading-relaxed text-neutral-300">{srv.description}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
