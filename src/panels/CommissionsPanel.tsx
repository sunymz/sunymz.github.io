import { useMemo, useState } from "react";
import {
  Accordion,
  AccordionItem,
  Badge,
  Button,
  Card,
  Checkbox,
  DataGrid,
  Divider,
  RadioGroup,
  useToast,
} from "@mdrbx/nerv-ui";
import { Copy, ExternalLink } from "lucide-react";
import type { SiteContent } from "../types/content";

type CommissionsPanelProps = {
  content: SiteContent;
  onOpenTos: () => void;
};

function formatIdr(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}

export default function CommissionsPanel({ content, onOpenTos }: CommissionsPanelProps) {
  const { addToast } = useToast();
  const [selectedTierId, setSelectedTierId] = useState(
    content.discordPackages[content.discordPackages.length - 1]?.id ?? "basic",
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const selectedTier = useMemo(
    () =>
      content.discordPackages.find((p) => p.id === selectedTierId) ??
      content.discordPackages[0],
    [content.discordPackages, selectedTierId],
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const totals = useMemo(() => {
    let idr = selectedTier?.idrAmount ?? 0;
    let usd = selectedTier?.usdAmount ?? 0;
    for (const addon of content.commissionAddons) {
      if (selectedAddons.includes(addon.id)) {
        idr += addon.idrAmount;
        usd += addon.usdAmount;
      }
    }
    return { idr, usd };
  }, [selectedTier, content.commissionAddons, selectedAddons]);

  const copyOrderBrief = async () => {
    const addonNames = content.commissionAddons
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => `- ${a.label}`);

    const brief = [
      `[COMMISSION INQUIRY // sonimp.com]`,
      `Package: ${selectedTier.name} (${formatIdr(selectedTier.idrAmount)} / US$${selectedTier.usdAmount})`,
      addonNames.length > 0 ? `Add-ons:\n${addonNames.join("\n")}` : "Add-ons: None",
      `Estimated Total: ${formatIdr(totals.idr)} / US$${totals.usd}`,
      `Notes: (describe your server theme / timeline here)`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(brief);
      addToast({
        message: "ORDER BRIEF COPIED — Paste directly into Discord DM to start consultation.",
        variant: "success",
        duration: 4000,
      });
    } catch {
      addToast({
        message: "CLIPBOARD BLOCKED — Open Discord directly to discuss your selected package.",
        variant: "warning",
        duration: 4000,
      });
    }
  };

  const openDiscord = () => {
    window.open(content.operator.socials.discord, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-6">
      {/* Interactive Commission Quote Builder */}
      <Card
        eyebrow="INTERACTIVE CONFIGURATOR"
        title="COMMISSION QUOTE BUILDER"
        variant="hud"
      >
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5">
            <RadioGroup
              label="1. SELECT DISCORD SETUP TIER"
              name="commission-tier"
              direction="vertical"
              color="orange"
              value={selectedTierId}
              onChange={setSelectedTierId}
              options={content.discordPackages.map((pkg) => ({
                value: pkg.id,
                label: `${pkg.name} — ${formatIdr(pkg.idrAmount)} (US$${pkg.usdAmount})`,
              }))}
            />

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                2. OPTIONAL ADD-ONS
              </p>
              <div className="space-y-2">
                {content.commissionAddons.map((addon) => (
                  <Checkbox
                    key={addon.id}
                    label={addon.label}
                    color="cyan"
                    checked={selectedAddons.includes(addon.id)}
                    onChange={() => toggleAddon(addon.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-orange-500/40 bg-black p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  ESTIMATED QUOTE
                </span>
                <Badge label={selectedTier.name} variant="warning" size="sm" />
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-400">{formatIdr(totals.idr)}</p>
                <p className="text-sm text-cyan-400">US${totals.usd}</p>
              </div>
              <p className="text-xs leading-relaxed text-neutral-300">{selectedTier.summary}</p>
              <div className="border-t border-neutral-800 pt-3">
                <p className="mb-1.5 text-xs uppercase tracking-wider text-neutral-400">
                  INCLUDED ({selectedTier.features.length} ITEMS)
                </p>
                <ul className="space-y-1 text-xs text-neutral-300">
                  {selectedTier.features.map((f) => (
                    <li key={f}>
                      <span className="mr-1.5 text-orange-400">&gt;</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Button variant="primary" size="sm" onClick={copyOrderBrief}>
                <Copy className="mr-1.5 inline h-3.5 w-3.5" />
                COPY ORDER BRIEF
              </Button>
              <Button variant="terminal" size="sm" onClick={openDiscord}>
                DM ON DISCORD <ExternalLink className="ml-1 inline h-3 w-3" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onOpenTos}>
                READ TOS
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <DataGrid
        title="TIER COMPARISON MATRIX"
        color="orange"
        columns={[
          { key: "tier", header: "TIER", width: "140px", sortable: true },
          { key: "idr", header: "IDR", width: "120px" },
          { key: "usd", header: "USD", width: "90px" },
          { key: "highlights", header: "ADDED VALUE" },
        ]}
        data={content.discordPackages.map((p) => ({
          tier: p.name,
          idr: formatIdr(p.idrAmount),
          usd: `US$${p.usdAmount}`,
          highlights: p.highlights,
        }))}
      />

      <Divider label="ALL PACKAGE BREAKDOWNS" color="cyan" />

      <Accordion multiple>
        {content.discordPackages.map((pkg) => (
          <AccordionItem
            key={pkg.id}
            id={pkg.id}
            title={`${pkg.name} — ${formatIdr(pkg.idrAmount)} / US$${pkg.usdAmount} (${pkg.features.length} FEATURES)`}
            color="cyan"
          >
            <p className="mb-2 text-xs text-neutral-300">{pkg.summary}</p>
            <ul className="space-y-1 text-xs text-neutral-300">
              {pkg.features.map((feat) => (
                <li key={feat}>
                  <span className="mr-2 text-orange-400">&gt;</span>
                  {feat}
                </li>
              ))}
            </ul>
          </AccordionItem>
        ))}
      </Accordion>

      <Divider label="OTHER SERVICES" color="orange" />

      <div className="grid gap-4 md:grid-cols-2">
        {content.otherServices.map((svc) => (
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
                  <span className="mr-2 text-cyan-400">+</span>
                  {feat}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Divider label="PAYMENT & POLICY" color="cyan" />

      <div className="grid gap-4 md:grid-cols-2">
        <Card eyebrow="SETTLEMENT" title="PAYMENT PLATFORMS">
          <p className="mb-3 text-xs text-neutral-300">
            Payments are processed via supported tipping platforms before delivery:
          </p>
          <div className="flex flex-wrap gap-2">
            {content.paymentMethods.map((method) => (
              <Badge key={method} label={method} variant="info" size="sm" />
            ))}
          </div>
        </Card>

        <Card eyebrow="NOTICE" title="IMPORTANT TERMS" variant="alert">
          <ul className="space-y-2 text-xs text-neutral-200">
            {content.commissionWarnings.map((w) => (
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
