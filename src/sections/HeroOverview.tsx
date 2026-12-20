import { ArrowUpRight, BarChart3, Code2, Database, Github, Server, Twitter } from "lucide-react";
import DiscordIcon from "../components/DiscordIcon";
import { EXPERTISE, RANKED_STRENGTHS, SOCIAL_LINKS, type ExpertiseItem } from "../data/siteData";

const ICON_MAP: Record<ExpertiseItem["icon"], typeof Server> = {
  server: Server,
  chart: BarChart3,
  database: Database,
  code: Code2,
};

export default function HeroOverview() {
  return (
    <section id="overview" className="border-b border-border py-16 sm:py-20 lg:py-24">
      <div className="section-container">
        {/* Hero Split */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              sunny
            </h1>
            <p className="mt-3 text-lg font-medium text-foreground/90 sm:text-xl">
              Software Engineer, Environmental Engineer &amp; Discord Server Architect
            </p>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted-foreground">
              Building operational dashboards, backend APIs, atmospheric &amp; air-quality data
              pipelines, and structured Discord community servers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#commissions" className="btn-primary">
                Commission Board
              </a>
              <a href="#engineering" className="btn-outline">
                View Engineering
              </a>
            </div>

            <div className="mt-7 flex items-center gap-2.5">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="GitHub (@schkj)"
              >
                <Github size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="X (@sunymz)"
              >
                <Twitter size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Discord"
              >
                <DiscordIcon size={18} />
              </a>
            </div>
          </div>

          {/* Profile Summary Surface (flat, zero nested cards) */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold text-foreground">Profile Summary</h2>
              <span className="font-mono text-sm text-accent">@sunymz</span>
            </div>

            <dl className="mt-4 divide-y divide-border text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">GitHub</dt>
                <dd>
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-medium text-foreground transition-colors hover:text-accent"
                  >
                    @schkj
                    <ArrowUpRight size={14} className="text-accent" />
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Core Focus</dt>
                <dd className="font-medium text-foreground">Backend · Data · Web</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Repositories</dt>
                <dd className="font-medium tabular-nums text-foreground">~40 personal &amp; org</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Community Ops</dt>
                <dd className="font-medium tabular-nums text-foreground">3+ years Discord admin</dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="tag-pill">Software Engineer</span>
              <span className="tag-pill">Environmental Engineer</span>
              <span className="tag-pill">IT Support</span>
            </div>
          </div>
        </div>

        {/* Core Disciplines & Ranked Strengths */}
        <div className="mt-14 border-t border-border pt-12">
          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
            <div>
              <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
                Core Capabilities
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {EXPERTISE.map((item) => {
                  const Icon = ICON_MAP[item.icon];
                  return (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">Ranked Strengths</h2>
              <ol className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {RANKED_STRENGTHS.map((strength, idx) => (
                  <li key={strength} className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium tabular-nums text-accent">
                      {idx + 1}.
                    </span>
                    <span className="leading-relaxed">{strength}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
