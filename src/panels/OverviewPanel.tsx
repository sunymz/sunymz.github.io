import { Badge, Card, DataGrid, Divider } from "@mdrbx/nerv-ui";
import { EXPERTISE, OPERATOR, TECHNICAL_PROFILE } from "../data/profile";

export default function OverviewPanel() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card eyebrow="IDENTITY" title={OPERATOR.handle} variant="hud">
          <p className="text-xs text-neutral-300">Primary operator handle</p>
        </Card>
        <Card eyebrow="SOURCE" title={OPERATOR.githubHandle} variant="hud">
          <p className="text-xs text-neutral-300">~40 repositories across personal & org work</p>
        </Card>
        <Card eyebrow="DISCIPLINE" title="ENG // ENV" variant="hud">
          <div className="flex flex-wrap gap-1.5">
            <Badge label="SOFTWARE" variant="warning" size="sm" />
            <Badge label="AIR QUALITY" variant="info" size="sm" />
            <Badge label="DISCORD" variant="success" size="sm" />
          </div>
        </Card>
      </div>

      <Divider label="CORE CAPABILITIES" color="orange" />

      <div className="grid gap-4 md:grid-cols-2">
        {EXPERTISE.map((item) => (
          <Card key={item.code} eyebrow={item.code} title={item.title}>
            <p className="text-sm leading-relaxed text-neutral-300">{item.description}</p>
          </Card>
        ))}
      </div>

      <Divider label="TECHNICAL PROFILE" color="cyan" />

      <DataGrid
        title="CAPABILITY MATRIX"
        color="cyan"
        showIndex
        columns={[
          { key: "area", header: "DOMAIN", width: "160px" },
          { key: "detail", header: "SPECIFICATION" },
        ]}
        data={TECHNICAL_PROFILE}
      />
    </div>
  );
}
