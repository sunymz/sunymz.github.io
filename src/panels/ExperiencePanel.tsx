import { useEffect, useState } from "react";
import { Badge, Button, Card } from "@mdrbx/nerv-ui";
import { ExternalLink } from "lucide-react";
import { COMMUNITY_SERVERS } from "../data/profile";

type GuildStats = { online: number };

const STATS_KEY_PREFIX = "discord-guild-stats";
const REFRESH_MS = 60_000;

function getCachedStats(guildId: string): GuildStats | null {
  try {
    const raw = localStorage.getItem(`${STATS_KEY_PREFIX}-${guildId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GuildStats & { fetchedAt: number };
    if (Date.now() - parsed.fetchedAt > REFRESH_MS) return null;
    return { online: parsed.online };
  } catch {
    return null;
  }
}

function saveCachedStats(guildId: string, stats: GuildStats) {
  try {
    localStorage.setItem(
      `${STATS_KEY_PREFIX}-${guildId}`,
      JSON.stringify({ ...stats, fetchedAt: Date.now() }),
    );
  } catch {
    // Ignore unavailable storage
  }
}

export default function ExperiencePanel() {
  const [guildStats, setGuildStats] = useState<Record<string, GuildStats>>({});

  useEffect(() => {
    const guildIds = COMMUNITY_SERVERS.filter((s) => s.guildId).map((s) => s.guildId!);
    let cancelled = false;

    const loadStats = async (guildId: string, useCache = true) => {
      if (useCache) {
        const cached = getCachedStats(guildId);
        if (cached) {
          if (!cancelled) setGuildStats((prev) => ({ ...prev, [guildId]: cached }));
          return;
        }
      }
      try {
        const res = await fetch(`https://discord.com/api/guilds/${guildId}/widget.json`);
        if (!res.ok) return;
        const data = (await res.json()) as { presence_count?: number };
        if (typeof data.presence_count === "number") {
          const stats: GuildStats = { online: data.presence_count };
          saveCachedStats(guildId, stats);
          if (!cancelled) setGuildStats((prev) => ({ ...prev, [guildId]: stats }));
        }
      } catch {
        // Fallback to static snapshot when widget is unreachable
      }
    };

    guildIds.forEach((id) => void loadStats(id));
    const timer = window.setInterval(
      () => guildIds.forEach((id) => void loadStats(id, false)),
      REFRESH_MS,
    );
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="space-y-6">
      <Card
        eyebrow="3+ YEARS ACTIVE"
        title="COMMUNITY & DISCORD SERVER OPERATIONS"
        variant="hud"
      >
        <p className="text-sm leading-relaxed text-neutral-300">
          Server architecture, moderation tooling, staffing, and community operations across JKT48V
          fanbases, indie VTuber servers, and automation workspaces.
        </p>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {COMMUNITY_SERVERS.map((srv) => {
          const live = srv.guildId ? guildStats[srv.guildId] : null;
          const onlineCount = live ? String(live.online) : srv.online;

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
                {onlineCount && (
                  <Badge label={`${onlineCount} ONLINE`} variant="success" size="sm" />
                )}
              </div>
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
