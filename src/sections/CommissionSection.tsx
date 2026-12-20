import { Check, CreditCard, Headphones, ShieldAlert, Wrench } from "lucide-react";
import DiscordIcon from "../components/DiscordIcon";
import {
  COMMISSION_NOTES,
  DISCORD_PACKAGES,
  OTHER_SERVICES,
  PAYMENT_METHODS,
  SOCIAL_LINKS,
} from "../data/siteData";

type CommissionSectionProps = {
  onOpenTos: () => void;
};

export default function CommissionSection({ onOpenTos }: CommissionSectionProps) {
  return (
    <section id="commissions" className="py-16 sm:py-20">
      <div className="section-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Commission Board</h2>
            <p className="mt-2 max-w-[65ch] text-base text-muted-foreground">
              Open commissions for Discord server setup, existing server restructuring, and
              practical tech support. Review package scope and general terms before ordering.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button type="button" onClick={onOpenTos} className="btn-outline">
              Terms of Service
            </button>
            <a
              href={SOCIAL_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <DiscordIcon size={16} />
              Consult on Discord
            </a>
          </div>
        </div>

        {/* 4 Discord Setup Packages (direct scannable grid, zero nested sub-cards) */}
        <div className="mt-10">
          <h3 className="text-lg font-semibold text-foreground sm:text-xl">
            Discord Setup Packages
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            One-time setup packages scaled from clean starter servers to full custom community
            builds.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {DISCORD_PACKAGES.map((pkg) => (
              <article
                key={pkg.name}
                className={`flex flex-col justify-between rounded-2xl border bg-card p-6 ${
                  pkg.featured ? "border-accent" : "border-border"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-base font-bold tracking-tight text-foreground">
                      {pkg.name}
                    </h4>
                    {pkg.featured && (
                      <span className="whitespace-nowrap rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-baseline gap-2 tabular-nums">
                    <span className="text-2xl font-bold text-foreground">{pkg.price}</span>
                    <span className="font-mono text-sm text-accent">{pkg.usd}</span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{pkg.note}</p>

                  <ul className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check size={14} className="mt-0.5 flex-shrink-0 text-accent" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={onOpenTos}
                    className={
                      pkg.featured ? "btn-primary w-full text-xs" : "btn-outline w-full text-xs"
                    }
                  >
                    Review Terms &amp; Order
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Other Services Pricing */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-foreground sm:text-xl">
            Tech Support &amp; Server Management
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {OTHER_SERVICES.map((service, index) => {
              const Icon = index === 0 ? Headphones : Wrench;
              return (
                <article
                  key={service.title}
                  className="flex flex-col justify-between rounded-xl border border-border bg-card p-6"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Icon size={18} className="flex-shrink-0 text-accent" />
                      <h4 className="text-lg font-semibold text-foreground">{service.title}</h4>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline gap-2.5 tabular-nums">
                      <span className="text-xl font-bold text-foreground sm:text-2xl">
                        {service.price}
                      </span>
                      <span className="font-mono text-sm text-accent">{service.usd}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{service.billing}</p>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {service.note}
                    </p>

                    <ul className="mt-4 grid gap-2 border-t border-border pt-4 text-xs text-muted-foreground sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check size={14} className="mt-0.5 flex-shrink-0 text-accent" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <a
                      href={SOCIAL_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline w-full text-xs"
                    >
                      <DiscordIcon size={14} />
                      Discuss Scope on Discord
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Payment Methods & Important Notes */}
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <CreditCard size={18} className="text-accent" />
              <h3 className="text-base font-semibold text-foreground">Payment Methods</h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Payments are processed through supported tipping platforms after scope confirmation:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PAYMENT_METHODS.map((method) => (
                <span key={method} className="tag-pill">
                  {method}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert size={18} className="text-accent" />
                <h3 className="text-base font-semibold text-foreground">Important Notes</h3>
              </div>
              <button
                type="button"
                onClick={onOpenTos}
                className="text-xs font-medium text-accent underline transition-opacity hover:opacity-80"
              >
                Full TOS
              </button>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
              {COMMISSION_NOTES.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
