import { Badge, Card, Divider } from "@mdrbx/nerv-ui";
import { ENV_FOCUS, ENV_HIGHLIGHTS, ENV_PROJECTS } from "../data/profile";

export default function EnvironmentPanel() {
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
          {ENV_FOCUS.map((tag) => (
            <Badge key={tag} label={tag} variant="info" size="sm" />
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {ENV_HIGHLIGHTS.map((item) => (
          <Card key={item.title} title={item.title}>
            <p className="text-xs leading-relaxed text-neutral-300">{item.description}</p>
          </Card>
        ))}
      </div>

      <Divider label="SELECTED RESEARCH & APPLIED WORK" color="orange" />

      <div className="grid gap-4 md:grid-cols-2">
        {ENV_PROJECTS.map((project) => (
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
    </div>
  );
}
