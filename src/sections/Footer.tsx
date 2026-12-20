import { Github, Twitter } from "lucide-react";
import DiscordIcon from "../components/DiscordIcon";
import { SOCIAL_LINKS } from "../data/siteData";

type FooterProps = {
  onOpenTos: () => void;
};

export default function Footer({ onOpenTos }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50 py-10">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#overview"
              className="inline-flex items-baseline gap-2 text-lg font-bold tracking-tight text-foreground transition-colors hover:text-accent"
            >
              <span>sunny</span>
              <span className="font-mono text-xs font-normal text-muted-foreground">@sunymz</span>
            </a>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Software Engineer, Environmental Engineer &amp; IT Support.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a href="#overview" className="text-muted-foreground transition-colors hover:text-accent">
              Overview
            </a>
            <a
              href="#engineering"
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              Engineering
            </a>
            <a
              href="#environment"
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              Environment
            </a>
            <a
              href="#community"
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              Community
            </a>
            <a
              href="#commissions"
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              Commissions
            </a>
            <button
              type="button"
              onClick={onOpenTos}
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              Terms of Service
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn h-9 w-9"
              aria-label="GitHub (@schkj)"
            >
              <Github size={16} />
            </a>
            <a
              href={SOCIAL_LINKS.x}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn h-9 w-9"
              aria-label="X (@sunymz)"
            >
              <Twitter size={16} />
            </a>
            <a
              href={SOCIAL_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn h-9 w-9"
              aria-label="Discord"
            >
              <DiscordIcon size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
          © {currentYear} sunny (@sunymz). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
