import { useCallback, useEffect, useMemo, useState } from "react";
import type { CommunityServer } from "../types/content";

type CachedGuild = { online: number; fetchedAt: number };

const CACHE_PREFIX = "discord-guild-stats";
const REFRESH_MS = 60_000;

export function useDiscordStats(servers: CommunityServer[]) {
  const [liveOnline, setLiveOnline] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  const guildIds = useMemo(
    () => servers.filter((s) => s.guildId).map((s) => s.guildId!),
    [servers],
  );

  const fetchAll = useCallback(
    async (force = false) => {
      setLoading(true);
      await Promise.all(
        guildIds.map(async (guildId) => {
          const key = `${CACHE_PREFIX}-${guildId}`;
          if (!force) {
            try {
              const raw = localStorage.getItem(key);
              if (raw) {
                const parsed = JSON.parse(raw) as CachedGuild;
                if (Date.now() - parsed.fetchedAt < REFRESH_MS) {
                  setLiveOnline((prev) => ({ ...prev, [guildId]: parsed.online }));
                  return;
                }
              }
            } catch {
              // ignore storage error
            }
          }

          try {
            const res = await fetch(`https://discord.com/api/guilds/${guildId}/widget.json`);
            if (!res.ok) return;
            const json = (await res.json()) as { presence_count?: number };
            if (typeof json.presence_count === "number") {
              const count = json.presence_count;
              setLiveOnline((prev) => ({ ...prev, [guildId]: count }));
              try {
                localStorage.setItem(
                  key,
                  JSON.stringify({ online: count, fetchedAt: Date.now() }),
                );
              } catch {
                // ignore storage error
              }
            }
          } catch {
            // fallback to static count
          }
        }),
      );
      setLoading(false);
    },
    [guildIds],
  );

  useEffect(() => {
    void fetchAll(false);
    const id = window.setInterval(() => void fetchAll(true), REFRESH_MS);
    return () => window.clearInterval(id);
  }, [fetchAll]);

  const totalMembers = useMemo(
    () => servers.reduce((sum, s) => sum + (s.members ?? 0), 0),
    [servers],
  );

  const totalOnline = useMemo(
    () =>
      servers.reduce((sum, s) => {
        const live = s.guildId !== undefined ? liveOnline[s.guildId] : undefined;
        return sum + (live ?? s.online ?? 0);
      }, 0),
    [servers, liveOnline],
  );

  return {
    liveOnline,
    totalMembers,
    totalOnline,
    loading,
    refresh: () => fetchAll(true),
  };
}
