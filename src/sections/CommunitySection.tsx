import { ArrowUpRight, Calendar, Shield, Users } from "lucide-react";
import DiscordIcon from "../components/DiscordIcon";
import { COMMUNITY_SERVERS } from "../data/siteData";
import { useDiscordStats } from "../hooks/useDiscordStats";

export default function CommunitySection() {
  const { liveOnline, totalMembers, totalOnline } = useDiscordStats(COMMUNITY_SERVERS);

  return (
    <section id="community" className="border-b border-border py-16 sm:py-20">
      <div className="section-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Community &amp; Server Experience
            </h2>
            <p className="mt-2 max-w-[65ch] text-base text-muted-foreground">
              3+ years managing and supporting Discord community servers across JKT48V fanbases,
              indie VTuber communities, and private staff workspaces.
            </p>
          </div>

          <div className="inline-flex items-center gap-4 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium tabular-nums text-muted-foreground">
            <span>{totalMembers.toLocaleString()} members</span>
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              {totalOnline.toLocaleString()} online
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {COMMUNITY_SERVERS.map((srv) => {
            const online =
              (srv.guildId !== undefined ? liveOnline[srv.guildId] : undefined) ?? srv.online;

            return (
              <article
                key={srv.name}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/60"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{srv.name}</h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">{srv.subtitle}</p>
                    </div>
                    {srv.link ? (
                      <a
                        href={srv.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg border border-accent/35 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        <DiscordIcon size={14} />
                        Join
                        <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span className="rounded-lg bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
                        Private
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs tabular-nums text-muted-foreground">
                    {srv.members !== undefined && (
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={13} className="text-accent" />
                        {srv.members.toLocaleString()} members
                      </span>
                    )}
                    {online !== undefined && (
                      <span className="inline-flex items-center gap-1.5 text-foreground/90">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        {online.toLocaleString()} online
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} className="text-accent" />
                      {srv.est}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
                    {srv.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-border/70 pt-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/90">
                      <Shield size={13} className="text-accent" />
                      {srv.role}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {srv.tags.map((tag) => (
                        <span key={`${srv.name}-${tag}`} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
