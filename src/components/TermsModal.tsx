import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import DiscordIcon from "./DiscordIcon";
import { SOCIAL_LINKS, TOS_CLAUSES } from "../data/siteData";

type TermsModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function TermsModal({ open, onClose }: TermsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousActive = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousActive?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tos-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog Surface */}
      <div className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
          <div>
            <h2 id="tos-modal-title" className="text-lg font-semibold text-foreground sm:text-xl">
              Terms of Service
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              General terms governing all Discord setup and tech support commissions.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-accent hover:text-accent"
            aria-label="Close Terms of Service"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Clauses */}
        <div className="overflow-y-auto px-6 py-5">
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {TOS_CLAUSES.map((clause) => (
              <section key={clause.title} className="border-b border-border/70 pb-4 last:border-b-0">
                <h3 className="text-sm font-semibold text-foreground">{clause.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {clause.body}
                </p>
              </section>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-secondary/40 px-6 py-3.5">
          <p className="text-xs text-muted-foreground">
            Questions before ordering? Free consultation is available via Discord.
          </p>
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={onClose} className="btn-outline px-4 py-2 text-xs">
              Close
            </button>
            <a
              href={SOCIAL_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 py-2 text-xs"
            >
              <DiscordIcon size={15} />
              Contact on Discord
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
