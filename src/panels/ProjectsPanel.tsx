import { Badge, Button, Card, Divider } from "@mdrbx/nerv-ui";
import { ExternalLink } from "lucide-react";
import { AREAS_OF_EXPERIENCE, NOTABLE_PROJECTS, ORG_WORK } from "../data/profile";

export default function ProjectsPanel() {
  const openUrl = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        {NOTABLE_PROJECTS.map((project) => (
          <Card
            key={project.name}
            eyebrow={project.visibility}
            title={project.name}
            footer={
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} label={tag} variant="info" size="sm" />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {project.steam && (
                    <Button
                      variant="terminal"
                      size="sm"
                      onClick={() => openUrl(project.steam!)}
                    >
                      STEAM <ExternalLink className="ml-1 inline h-3 w-3" />
                    </Button>
                  )}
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
            <p className="text-sm leading-relaxed text-neutral-300">{project.summary}</p>
          </Card>
        ))}
      </div>

      <Divider label="ORGANIZATION WORK" color="orange" />

      <div className="grid gap-4 md:grid-cols-3">
        {ORG_WORK.map((item) => (
          <Card key={item.org} eyebrow="ORG" title={item.org} variant="hud">
            <p className="text-xs leading-relaxed text-neutral-300">{item.detail}</p>
          </Card>
        ))}
      </div>

      <Divider label="AREAS OF EXPERIENCE" color="cyan" />

      <Card title="OPERATIONAL DOMAINS">
        <div className="flex flex-wrap gap-2">
          {AREAS_OF_EXPERIENCE.map((area) => (
            <Badge key={area} label={area} variant="default" size="sm" />
          ))}
        </div>
      </Card>
    </div>
  );
}
