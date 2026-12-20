import { ArrowUpRight } from "lucide-react";
import {
  AREAS_OF_EXPERIENCE,
  NOTABLE_PROJECTS,
  ORG_WORK,
  SOCIAL_LINKS,
  TECHNICAL_PROFILE,
} from "../data/siteData";

export default function EngineeringSection() {
  return (
    <section id="engineering" className="border-b border-border py-16 sm:py-20">
      <div className="section-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Software Engineering</h2>
            <p className="mt-2 max-w-[65ch] text-base text-muted-foreground">
              Personal repositories, private systems, and organization engineering across backend
              APIs, operational dashboards, and data visualization tools.
            </p>
          </div>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            GitHub (@schkj)
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Notable Projects */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {NOTABLE_PROJECTS.map((project) => (
            <article
              key={project.name}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/60"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                    >
                      {project.name}
                      <ArrowUpRight size={16} className="text-muted-foreground" />
                    </a>
                  </h3>
                  {project.steam && (
                    <a
                      href={project.steam}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      Steam
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={`${project.name}-${tag}`} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Organization Work + Technical Profile */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground">Organization &amp; Private Work</h3>
            <div className="mt-4 divide-y divide-border">
              {ORG_WORK.map((item) => (
                <div key={item.org} className="py-3.5 first:pt-0 last:pb-0">
                  <h4 className="font-mono text-sm font-medium text-accent">{item.org}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground">Technical Profile</h3>
            <dl className="mt-4 divide-y divide-border text-sm">
              {TECHNICAL_PROFILE.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5 first:pt-0"
                >
                  <dt className="font-mono text-xs font-medium text-accent">{spec.label}</dt>
                  <dd className="text-muted-foreground">{spec.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 border-t border-border pt-5">
              <h4 className="text-sm font-semibold text-foreground">Areas of Experience</h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {AREAS_OF_EXPERIENCE.map((area) => (
                  <span
                    key={area}
                    className="rounded-md bg-secondary px-2.5 py-1 text-xs text-foreground/85"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
