import { useMemo, useState } from "react";
import { BarChart3, FlaskConical, Radar } from "lucide-react";
import {
  ENV_FOCUS_TAGS,
  ENV_PILLARS,
  ENV_PROJECTS,
  type EnvPillarItem,
  type EnvProjectItem,
} from "../data/siteData";

const PILLAR_ICONS: Record<EnvPillarItem["icon"], typeof Radar> = {
  radar: Radar,
  flask: FlaskConical,
  chart: BarChart3,
};

type CategoryFilter = "All" | EnvProjectItem["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Research Topic",
  "Applied Project",
  "Data Engineering",
  "Modeling Project",
];

export default function EnvironmentSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? ENV_PROJECTS
        : ENV_PROJECTS.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  return (
    <section id="environment" className="border-b border-border py-16 sm:py-20">
      <div className="section-container">
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Environmental Science &amp; Technology
          </h2>
          <p className="mt-2 max-w-[68ch] text-base text-muted-foreground">
            Bridging atmospheric monitoring with practical software: instrument QA/QC, long-term air
            quality analysis, low-cost sensor validation, and data-driven tools for environmental
            reporting.
          </p>
        </div>

        {/* Focus Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {ENV_FOCUS_TAGS.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>

        {/* 3 Hairlined Domain Pillars */}
        <div className="mt-8 grid divide-y divide-border rounded-xl border border-border bg-card md:grid-cols-3 md:divide-x md:divide-y-0">
          {ENV_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <div key={pillar.title} className="p-6">
                <div className="flex items-center gap-2.5">
                  <Icon size={18} className="flex-shrink-0 text-accent" />
                  <h3 className="text-base font-semibold text-foreground">{pillar.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Selected Projects Header + Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-xl font-semibold text-foreground">Selected Projects</h3>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter environmental projects">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isSelected}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-accent text-accent-foreground"
                      : "border border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards (badge beside/below title, zero eyebrow kicker above heading) */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/50"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-base font-semibold text-foreground sm:text-lg">
                    {project.title}
                  </h4>
                  <span className="flex-shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    {project.category}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={`${project.title}-${tag}`} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
