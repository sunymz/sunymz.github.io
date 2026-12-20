import { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Divider,
  InputField,
  SelectMenu,
  SystemDialog,
  WireframeLoader,
} from "@mdrbx/nerv-ui";
import { ExternalLink, Star } from "lucide-react";
import type { LiveGitHubRepo } from "../hooks/useGitHubStats";
import type { ProjectItem, SiteContent } from "../types/content";

type ProjectsPanelProps = {
  content: SiteContent;
  liveRepos: LiveGitHubRepo[];
  githubLoading: boolean;
  inspectorPortal?: Element | null;
  onInspectorChange?: (open: boolean) => void;
};

export interface UnifiedProject {
  id: string;
  name: string;
  link: string;
  steam?: string;
  summary: string;
  tags: string[];
  source: "CURATED" | "LIVE GITHUB";
  visibility: string;
  stars?: number;
  forks?: number;
  updatedAt?: string;
}

export default function ProjectsPanel({
  content,
  liveRepos,
  githubLoading,
  inspectorPortal,
  onInspectorChange,
}: ProjectsPanelProps) {
  const [query, setQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState("ALL");
  const [selected, setSelected] = useState<UnifiedProject | null>(null);

  useEffect(() => {
    onInspectorChange?.(selected !== null);
  }, [selected, onInspectorChange]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [selected]);

  const combined = useMemo<UnifiedProject[]>(() => {
    const curated: UnifiedProject[] = content.notableProjects.map((p: ProjectItem) => ({
      id: `curated-${p.name}`,
      name: p.name,
      link: p.link,
      steam: p.steam,
      summary: p.summary,
      tags: p.tags,
      source: "CURATED",
      visibility: p.visibility,
    }));

    const curatedUrls = new Set(curated.map((c) => c.link.toLowerCase()));
    const live: UnifiedProject[] = liveRepos
      .filter((r) => !curatedUrls.has(r.html_url.toLowerCase()))
      .map((r) => ({
        id: `gh-${r.id}`,
        name: r.name,
        link: r.html_url,
        summary: r.description || "Public repository on GitHub.",
        tags: [r.language || "Code", "GitHub"].filter(Boolean),
        source: "LIVE GITHUB",
        visibility: "PUBLIC",
        stars: r.stargazers_count,
        forks: r.forks_count,
        updatedAt: r.updated_at.slice(0, 10),
      }));

    return [...curated, ...live];
  }, [content.notableProjects, liveRepos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return combined.filter((item) => {
      if (sourceFilter !== "ALL" && item.source !== sourceFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [combined, query, sourceFilter]);

  const openUrl = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-6">
      {/* Live Search & Filter Bar */}
      <Card eyebrow="REPOSITORY INDEX" title="FILTER & INSPECT PROJECTS" variant="hud">
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <InputField
            label="SEARCH PROJECTS OR TAGS"
            color="cyan"
            placeholder="e.g. air quality, maps, steam, typescript..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <SelectMenu
            label="SOURCE FEED"
            color="orange"
            value={sourceFilter}
            onValueChange={(val) => setSourceFilter(String(val))}
            options={[
              { value: "ALL", label: `ALL (${combined.length})` },
              { value: "CURATED", label: "CURATED HIGHLIGHTS" },
              { value: "LIVE GITHUB", label: "LIVE GITHUB FEED" },
            ]}
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge label={`${filtered.length} MATCHING`} variant="info" size="sm" />
          {githubLoading && <Badge label="SYNCING GITHUB..." variant="warning" size="sm" />}
          {(query || sourceFilter !== "ALL") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery("");
                setSourceFilter("ALL");
              }}
            >
              RESET FILTERS
            </Button>
          )}
        </div>
      </Card>

      {githubLoading && combined.length === 0 ? (
        <div className="flex justify-center py-10">
          <WireframeLoader size={64} color="cyan" label="LOADING REPOSITORIES" />
        </div>
      ) : filtered.length === 0 ? (
        <Card title="NO MATCHING PROJECTS" variant="alert">
          <p className="text-sm text-neutral-300">
            No repositories matched &ldquo;{query}&rdquo;. Clear the filter to view all projects.
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((project) => (
            <Card
              key={project.id}
              eyebrow={`${project.source} // ${project.visibility}`}
              title={project.name}
              footer={
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} label={tag} variant="info" size="sm" />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="terminal"
                      size="sm"
                      onClick={() => setSelected(project)}
                    >
                      INSPECT
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openUrl(project.link)}
                    >
                      REPO <ExternalLink className="ml-1 inline h-3 w-3" />
                    </Button>
                  </div>
                </div>
              }
            >
              <p className="mb-3 text-sm leading-relaxed text-neutral-300">{project.summary}</p>
              {(project.stars !== undefined || project.updatedAt) && (
                <div className="flex flex-wrap gap-2 text-xs text-neutral-400">
                  {project.stars !== undefined && (
                    <span className="inline-flex items-center gap-1 text-orange-400">
                      <Star className="h-3 w-3" /> {project.stars}
                    </span>
                  )}
                  {project.updatedAt && <span>UPDATED {project.updatedAt}</span>}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <Divider label="ORGANIZATION WORK" color="orange" />

      <div className="grid gap-4 md:grid-cols-3">
        {content.orgWork.map((item) => (
          <Card key={item.org} eyebrow="ORG" title={item.org} variant="hud">
            <p className="text-xs leading-relaxed text-neutral-300">{item.detail}</p>
          </Card>
        ))}
      </div>

      <Divider label="AREAS OF EXPERIENCE" color="cyan" />

      <Card title="OPERATIONAL DOMAINS">
        <div className="flex flex-wrap gap-2">
          {content.areasOfExperience.map((area) => (
            <Badge key={area} label={area} variant="default" size="sm" />
          ))}
        </div>
      </Card>

      {/* Centered Project Inspector Pop-up Modal (replaces nested Drawer-on-Drawer) */}
      <SystemDialog
        open={selected !== null}
        title={selected ? `INSPECT // ${selected.name.toUpperCase()}` : "PROJECT INSPECTOR"}
        severity="normal"
        acceptText="OPEN GITHUB REPO"
        declineText="CLOSE"
        onAccept={() => {
          if (selected) openUrl(selected.link);
        }}
        onDecline={() => setSelected(null)}
        onClose={() => setSelected(null)}
        portalContainer={inspectorPortal}
        className="!max-w-xl shadow-[0_0_40px_rgba(0,246,255,0.18)]"
      >
        {selected && (
          <div className="space-y-4 text-left text-sm text-neutral-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <Badge label={selected.source} variant="warning" size="sm" />
                <Badge label={selected.visibility} variant="info" size="sm" />
                {selected.stars !== undefined && (
                  <Badge label={`${selected.stars} STARS`} variant="success" size="sm" />
                )}
                {selected.forks !== undefined && (
                  <Badge label={`${selected.forks} FORKS`} variant="default" size="sm" />
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="border border-nerv-mid-gray px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-nerv-orange hover:border-nerv-orange hover:bg-nerv-dark-gray"
              >
                [ESC]
              </button>
            </div>

            <p className="leading-relaxed text-neutral-300">{selected.summary}</p>

            {selected.updatedAt && (
              <p className="text-xs uppercase tracking-wider text-neutral-400">
                LAST UPDATED: {selected.updatedAt}
              </p>
            )}

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-orange-400">
                TAGS
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selected.tags.map((tag) => (
                  <Badge key={tag} label={tag} variant="info" size="sm" />
                ))}
              </div>
            </div>

            {selected.steam && (
              <div className="pt-1">
                <Button
                  variant="terminal"
                  size="sm"
                  onClick={() => openUrl(selected.steam!)}
                >
                  OPEN ON STEAM <ExternalLink className="ml-1 inline h-3 w-3" />
                </Button>
              </div>
            )}
          </div>
        )}
      </SystemDialog>
    </div>
  );
}
