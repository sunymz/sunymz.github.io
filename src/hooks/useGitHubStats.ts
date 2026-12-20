import { useCallback, useEffect, useState } from "react";

export interface LiveGitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GitHubTelemetry {
  publicRepos: number;
  followers: number;
  totalStars: number;
  languages: { label: string; value: number }[];
  repos: LiveGitHubRepo[];
  fetchedAt: number;
}

const CACHE_TTL_MS = 5 * 60_000;

export function useGitHubStats(username: string) {
  const [data, setData] = useState<GitHubTelemetry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(
    async (force = false) => {
      const cacheKey = `sonimp-gh-telemetry-${username}`;
      if (!force) {
        try {
          const raw = localStorage.getItem(cacheKey);
          if (raw) {
            const cached = JSON.parse(raw) as GitHubTelemetry;
            if (Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
              setData(cached);
              setLoading(false);
              setError(null);
              return;
            }
          }
        } catch {
          // ignore storage errors
        }
      }

      setLoading(true);
      setError(null);
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=15`),
        ]);
        if (!userRes.ok || !reposRes.ok) {
          throw new Error(`GitHub API ${userRes.status}/${reposRes.status}`);
        }
        const userJson = (await userRes.json()) as {
          public_repos?: number;
          followers?: number;
        };
        const reposJson = (await reposRes.json()) as LiveGitHubRepo[];

        const ownRepos = reposJson.filter((r) => !r.fork);
        const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

        const langCounts = new Map<string, number>();
        for (const repo of ownRepos) {
          if (repo.language) {
            langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
          }
        }
        const languages = Array.from(langCounts.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([label, value]) => ({ label: label.toUpperCase(), value }));

        const telemetry: GitHubTelemetry = {
          publicRepos: userJson.public_repos ?? ownRepos.length,
          followers: userJson.followers ?? 0,
          totalStars,
          languages,
          repos: ownRepos.slice(0, 10),
          fetchedAt: Date.now(),
        };

        try {
          localStorage.setItem(cacheKey, JSON.stringify(telemetry));
        } catch {
          // ignore storage errors
        }

        setData(telemetry);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unavailable");
      } finally {
        setLoading(false);
      }
    },
    [username],
  );

  useEffect(() => {
    void fetchStats(false);
  }, [fetchStats]);

  return { data, loading, error, refresh: () => fetchStats(true) };
}
