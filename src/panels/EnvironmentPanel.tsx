import { useMemo, useState } from "react";
import { Badge, Button, Card, Divider, InputField, RadioGroup } from "@mdrbx/nerv-ui";
import type { SiteContent } from "../types/content";

type EnvironmentPanelProps = {
  content: SiteContent;
};

export default function EnvironmentPanel({ content }: EnvironmentPanelProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ALL");

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(content.envProjects.map((p) => p.category)));
    return [
      { value: "ALL", label: "ALL" },
      ...uniq.map((c) => ({ value: c, label: c })),
    ];
  }, [content.envProjects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return content.envProjects.filter((p) => {
      if (category !== "ALL" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [content.envProjects, query, category]);

  return (
    <div className="space-y-6">
      <Card
        eyebrow="ATMOSPHERIC & AIR QUALITY"
        title="ENVIRONMENTAL SCIENCE & TECHNOLOGY"
        variant="hud"
      >
        <p className="mb-4 text-sm leading-relaxed text-neutral-300">
          Bridging atmospheric monitoring with practical software: instrument QA/QC, long-term air
          quality analysis, low-cost sensor validation, and data-driven reporting tools.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {content.envFocus.map((tag) => (
            <Badge key={tag} label={tag} variant="info" size="sm" />
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {content.envHighlights.map((item) => (
          <Card key={item.title} title={item.title}>
            <p className="text-xs leading-relaxed text-neutral-300">{item.description}</p>
          </Card>
        ))}
      </div>

      <Divider label="FILTER RESEARCH & APPLIED WORK" color="orange" />

      <Card variant="hud">
        <div className="space-y-4">
          <InputField
            label="SEARCH ATMOSPHERIC STUDIES"
            color="cyan"
            placeholder="e.g. AOD, PM2.5, black carbon, ozone, machine learning..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <RadioGroup
            label="CATEGORY"
            name="env-category"
            direction="horizontal"
            color="orange"
            options={categories}
            value={category}
            onChange={setCategory}
          />
          <div className="flex items-center gap-2">
            <Badge label={`${filtered.length} / ${content.envProjects.length} SHOWN`} variant="info" size="sm" />
            {(query || category !== "ALL") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setCategory("ALL");
                }}
              >
                CLEAR
              </Button>
            )}
          </div>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card title="NO MATCHING STUDIES" variant="alert">
          <p className="text-sm text-neutral-300">
            No environmental projects matched your current filter.
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((project) => (
            <Card
              key={project.title}
              eyebrow={project.category}
              title={project.title}
              footer={
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} label={tag} variant="default" size="sm" />
                  ))}
                </div>
              }
            >
              <p className="text-sm leading-relaxed text-neutral-300">{project.summary}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
