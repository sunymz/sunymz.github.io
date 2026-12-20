import {
  Accordion,
  AccordionItem,
  Badge,
  Button,
  Card,
  DataGrid,
  Divider,
} from "@mdrbx/nerv-ui";
import { ExternalLink } from "lucide-react";
import {
  COMMISSION_WARNINGS,
  DISCORD_PACKAGES,
  OPERATOR,
  OTHER_SERVICES,
  PAYMENT_METHODS,
} from "../data/profile";

type CommissionsPanelProps = {
  onOpenTos: () => void;
};

export default function CommissionsPanel({ onOpenTos }: CommissionsPanelProps) {
  const openDiscord = () => {
    window.open(OPERATOR.socials.discord, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        {DISCORD_PACKAGES.map((pkg) => (
          <Card
            key={pkg.id}
            eyebrow="DISCORD SETUP"
            title={`${pkg.name} — ${pkg.idr} (${pkg.usd})`}
            subtitle={pkg.summary}
            variant={pkg.id === "professional" ? "hud" : "default"}
            footer={
              <div className="flex flex-wrap gap-2">
                <Button variant="primary" size="sm" onClick={onOpenTos}>
                  READ TOS & ORDER
                </Button>
                <Button variant="ghost" size="sm" onClick={openDiscord}>
                  CONSULT <ExternalLink className="ml-1 inline h-3 w-3" />
                </Button>
              </div>
            }
          >
            <Accordion defaultOpen={pkg.id === "professional" ? [pkg.id] : []}>
              <AccordionItem
                id={pkg.id}
                title={`INCLUDED FEATURES (${pkg.features.length})`}
                color="cyan"
              >
                <ul className="space-y-1.5 text-xs text-neutral-300">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="text-orange-400" aria-hidden="true">
                        &gt;
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </AccordionItem>
            </Accordion>
          </Card>
        ))}
      </div>

      <DataGrid
        title="TIER COMPARISON"
        color="orange"
        columns={[
          { key: "tier", header: "TIER", width: "140px" },
          { key: "idr", header: "IDR", width: "120px" },
          { key: "usd", header: "USD", width: "90px" },
          { key: "highlights", header: "ADDED VALUE" },
        ]}
        data={DISCORD_PACKAGES.map((p) => ({
          tier: p.name,
          idr: p.idr,
          usd: p.usd,
          highlights: p.highlights,
        }))}
      />

      <Divider label="OTHER SERVICES" color="cyan" />

      <div className="grid gap-4 md:grid-cols-2">
        {OTHER_SERVICES.map((svc) => (
          <Card
            key={svc.title}
            eyebrow={svc.billing}
            title={`${svc.title} — ${svc.idr}`}
            subtitle={svc.usd}
            footer={
              <Button variant="terminal" size="sm" onClick={openDiscord}>
                CONSULT ON DISCORD <ExternalLink className="ml-1 inline h-3 w-3" />
              </Button>
            }
          >
            <p className="mb-3 text-sm text-neutral-300">{svc.note}</p>
            <ul className="space-y-1 text-xs text-neutral-300">
              {svc.features.map((feat) => (
                <li key={feat}>
                  <span className="mr-2 text-cyan-400" aria-hidden="true">
                    +
                  </span>
                  {feat}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Divider label="PAYMENT & POLICY" color="orange" />

      <div className="grid gap-4 md:grid-cols-2">
        <Card eyebrow="SETTLEMENT" title="PAYMENT PLATFORMS">
          <p className="mb-3 text-xs text-neutral-300">
            Payments are processed via supported tipping platforms before delivery:
          </p>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_METHODS.map((method) => (
              <Badge key={method} label={method} variant="info" size="sm" />
            ))}
          </div>
        </Card>

        <Card eyebrow="NOTICE" title="IMPORTANT TERMS" variant="alert">
          <ul className="space-y-2 text-xs text-neutral-200">
            {COMMISSION_WARNINGS.map((w) => (
              <li key={w} className="flex items-start gap-2">
                <span className="text-red-400" aria-hidden="true">
                  !
                </span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Button variant="danger" size="sm" onClick={onOpenTos}>
              OPEN FULL TERMS OF SERVICE
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
