import { MonitorOverlay } from "@mdrbx/nerv-ui";
import type { MagiVote } from "@mdrbx/nerv-ui";

export const displayFont = { fontFamily: "var(--font-nerv-display)" };
export const monoFont = { fontFamily: "var(--font-nerv-mono)" };

export type ChannelTheme = {
  accent: string;
  border: string;
  tint: string;
  color: "cyan" | "orange" | "red";
  backdrop: "radar" | "wave" | "grid";
};

export interface DomainChannelProfile {
  id: "projects" | "environment" | "commissions";
  designation: string;
  name: string;
  plug: string;
  unit: string;
  status: string;
  telemetry: string;
  metricLine: string;
  theme: ChannelTheme;
}

const phaseLabels = Array.from(
  { length: 10 },
  (_, index) => `PHASE ${String(index + 8).padStart(2, "0")}`,
);

function ChannelBackdrop({
  kind,
  accent,
  tick,
}: {
  kind: ChannelTheme["backdrop"];
  accent: string;
  tick: number;
}) {
  const shift = (tick * 11) % 60;

  if (kind === "radar") {
    return (
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 320 400"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="grid-cyan" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="320" height="400" fill="url(#grid-cyan)" />
        <circle cx="160" cy="195" r="52" fill="none" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="160" cy="195" r="96" fill="none" stroke={accent} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="160" cy="195" r="138" fill="none" stroke={accent} strokeOpacity="0.2" strokeWidth="1" />
        <line
          x1="160"
          y1="195"
          x2={160 + Math.cos((tick * 0.45) % (Math.PI * 2)) * 135}
          y2={195 + Math.sin((tick * 0.45) % (Math.PI * 2)) * 135}
          stroke={accent}
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          stroke="#7FFF9F"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          points={`0,260 40,${250 - (shift % 18)} 80,265 120,${235 + (shift % 14)} 160,255 200,${242 - (shift % 16)} 240,262 280,${246 + (shift % 12)} 320,258`}
        />
      </svg>
    );
  }

  if (kind === "wave") {
    return (
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 320 400"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="grid-indigo" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke={accent} strokeOpacity="0.2" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="320" height="400" fill="url(#grid-indigo)" />
        <path
          d={`M 0 185 Q 40 ${145 + (shift % 24)}, 80 185 T 160 185 T 240 185 T 320 185`}
          fill="none"
          stroke={accent}
          strokeOpacity="0.7"
          strokeWidth="1.6"
        />
        <path
          d={`M 0 220 Q 50 ${255 - (shift % 22)}, 100 220 T 200 220 T 320 220`}
          fill="none"
          stroke="#00F6FF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="5 3"
        />
        <rect x="44" y="138" width="232" height="118" fill="none" stroke={accent} strokeOpacity="0.26" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-35"
      viewBox="0 0 320 400"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="grid-crimson" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="320" height="400" fill="url(#grid-crimson)" />
      <polygon
        points="160,115 245,165 245,255 160,305 75,255 75,165"
        fill="none"
        stroke={accent}
        strokeOpacity="0.48"
        strokeWidth="1.2"
      />
      <polygon
        points="160,145 218,180 218,240 160,275 102,240 102,180"
        fill="none"
        stroke="#FF9900"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <line x1="0" y1={140 + shift * 2} x2="320" y2={140 + shift * 2} stroke={accent} strokeOpacity="0.4" strokeWidth="1" />
    </svg>
  );
}

export function DomainChannelCard({
  channel,
  index,
  tick,
  onSelect,
}: {
  channel: DomainChannelProfile;
  index: number;
  tick: number;
  onSelect: () => void;
}) {
  const pulsePhase = (tick + index) % 6;
  const isElevated = pulsePhase >= 4;

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group relative min-h-[24rem] w-full overflow-hidden border bg-black text-left transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF9900]"
      style={{
        borderColor: channel.theme.border,
        boxShadow: `inset 0 0 0 1px ${channel.theme.border}, 0 0 28px ${channel.theme.border.replace("0.34", "0.18")}`,
      }}
    >
      <ChannelBackdrop kind={channel.theme.backdrop} accent={channel.theme.accent} tick={tick} />

      <div className="absolute inset-0" style={{ background: channel.theme.tint }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.12),transparent_42%),linear-gradient(180deg,transparent,rgba(0,0,0,0.34)_48%,rgba(0,0,0,0.86))]" />

      <MonitorOverlay
        color={channel.theme.color}
        density="dense"
        opacity={0.72}
        label={channel.designation}
        secondaryLabel={channel.status}
      />

      {/* Center vertical crosshair */}
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/12" />

      {/* Top metadata header */}
      <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-3 sm:left-4 sm:right-4 sm:top-4">
        <div>
          <div
            className="text-[0.78rem] uppercase tracking-[0.12em]"
            style={{ ...displayFont, color: channel.theme.accent }}
          >
            {channel.designation}
          </div>
          <div
            className="mt-1 text-[1.4rem] uppercase leading-none tracking-[0.08em] sm:text-[1.65rem]"
            style={{ ...displayFont, color: "#7FFF9F" }}
          >
            {channel.name}
          </div>
        </div>
        <div
          className="border px-2 py-1 text-right text-[9px] uppercase tracking-[0.16em]"
          style={{
            ...monoFont,
            color: isElevated ? "#FF9900" : channel.theme.accent,
            borderColor: isElevated ? "rgba(255,153,0,0.5)" : channel.theme.border,
            backgroundColor: "rgba(0,0,0,0.62)",
          }}
        >
          <div>FEED {isElevated ? "VECTORED" : "HELD"}</div>
          <div className="mt-1 opacity-75">{channel.telemetry}</div>
        </div>
      </div>

      {/* Center live readout callout */}
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center">
        <div
          className="inline-block border bg-black/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white/80 transition-colors group-hover:border-[#FF9900] group-hover:text-[#FF9900]"
          style={{ ...monoFont, borderColor: channel.theme.border }}
        >
          {channel.metricLine} · CLICK TO INSPECT
        </div>
      </div>

      {/* Bottom plug strip + segmented bar + CHECK O.K. */}
      <div className="absolute bottom-4 left-3 right-3 grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:left-4 sm:right-4">
        <div className="grid gap-2">
          <div
            className="flex items-center justify-between border px-2 py-1 text-[10px] uppercase tracking-[0.15em]"
            style={{
              ...monoFont,
              color: "#FF7AB9",
              borderColor: "rgba(255, 122, 185, 0.35)",
              backgroundColor: "rgba(16, 0, 18, 0.65)",
            }}
          >
            <span>{channel.plug}</span>
            <span>{channel.unit}</span>
          </div>
          <div
            className="h-3 overflow-hidden border"
            style={{ borderColor: channel.theme.border, backgroundColor: "rgba(0,0,0,0.72)" }}
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: isElevated ? "68%" : "90%",
                backgroundColor: isElevated ? "#FF2B1D" : "#7FFF9F",
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(0,0,0,0.38) 8px, rgba(0,0,0,0.38) 10px)",
              }}
            />
          </div>
        </div>
        <div
          className="flex min-w-[5.5rem] items-center justify-center border px-2 py-1 text-center text-[0.95rem] uppercase tracking-[0.08em]"
          style={{
            ...displayFont,
            color: isElevated ? "#FF2B1D" : "#FF7AB9",
            borderColor: isElevated ? "rgba(255,43,29,0.5)" : "rgba(255, 122, 185, 0.35)",
            backgroundColor: "rgba(0,0,0,0.72)",
          }}
        >
          {isElevated ? "OPEN DECK" : "CHECK O.K."}
        </div>
      </div>
    </button>
  );
}

function getMagiStatusMeta(status: MagiVote["status"]) {
  switch (status) {
    case "accepted":
      return {
        label: "accepted",
        text: "#000000",
        accent: "#FF9900",
        soft: "rgba(255, 153, 0, 0.18)",
        border: "rgba(255, 153, 0, 0.42)",
      };
    case "rejected":
      return {
        label: "alert",
        text: "#000000",
        accent: "#FF2B1D",
        soft: "rgba(255, 43, 29, 0.18)",
        border: "rgba(255, 43, 29, 0.42)",
      };
    case "computing":
      return {
        label: "syncing",
        text: "#00F6FF",
        accent: "#00F6FF",
        soft: "rgba(0, 246, 255, 0.16)",
        border: "rgba(0, 246, 255, 0.36)",
      };
    default:
      return {
        label: "standby",
        text: "#7FFF9F",
        accent: "#7FFF9F",
        soft: "rgba(127, 255, 159, 0.12)",
        border: "rgba(127, 255, 159, 0.26)",
      };
  }
}

function ConsensusNode({
  vote,
  slot,
  index,
  lines,
}: {
  vote: MagiVote;
  slot: "top" | "left" | "right";
  index: number;
  lines: string[];
}) {
  const meta = getMagiStatusMeta(vote.status);
  const solid = vote.status === "accepted" || vote.status === "rejected";

  return (
    <div
      className="relative overflow-hidden border bg-black px-4 py-3"
      style={{
        borderColor: meta.border,
        backgroundImage: `linear-gradient(180deg, ${meta.soft}, rgba(0,0,0,0.94) 68%)`,
        boxShadow: `inset 0 0 0 1px ${meta.soft}, 0 0 18px ${meta.soft}`,
      }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />

      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-white/40" style={monoFont}>
            {slot === "top" ? "central arbiter" : "domain rail"}
          </div>
          <div
            className="mt-1 text-[1.05rem] uppercase tracking-[0.12em]"
            style={{ ...displayFont, color: slot === "top" ? "#EDE7DB" : meta.accent }}
          >
            {vote.name}
          </div>
        </div>
        <div
          className="border px-2 py-1 text-[10px] uppercase tracking-[0.18em]"
          style={{
            ...monoFont,
            color: solid ? meta.text : meta.accent,
            borderColor: meta.border,
            backgroundColor: solid ? meta.accent : "rgba(0,0,0,0.45)",
          }}
        >
          0{index}
        </div>
      </div>

      <div className="mt-4">
        <div
          className="inline-flex min-w-[9.5rem] items-center justify-center border px-3 py-1.5 text-center text-[1.45rem] uppercase tracking-[0.08em]"
          style={{
            ...displayFont,
            color: solid ? meta.text : meta.accent,
            borderColor: meta.border,
            backgroundColor: solid ? meta.accent : "rgba(0,0,0,0.42)",
          }}
        >
          {meta.label}
        </div>
      </div>

      <div className="mt-4 grid gap-1.5">
        {lines.map((line) => (
          <div
            key={`${vote.name}-${line}`}
            className="border px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-white/60"
            style={{ ...monoFont, borderColor: "rgba(255,255,255,0.08)" }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

export function OperatorConsensusBraid({
  votes,
  nodeLines,
}: {
  votes: MagiVote[];
  nodeLines: [string[], string[], string[]];
}) {
  return (
    <div className="relative overflow-hidden border border-[#FF9900]/30 bg-black px-4 py-5 sm:px-5">
      {/* Pyramid connector lines */}
      <div className="absolute left-1/2 top-[28%] h-[14%] w-px -translate-x-1/2 bg-[#FF9900]/45" />
      <div className="absolute left-[26%] top-[42%] h-px w-[48%] bg-[#FF9900]/45" />
      <div className="absolute left-[26%] top-[42%] h-[16%] w-px bg-[#FF9900]/45" />
      <div className="absolute right-[26%] top-[42%] h-[16%] w-px bg-[#FF9900]/45" />

      <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#FF9900]/20 pb-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.24em] text-white/35" style={monoFont}>
            operator / module consensus
          </div>
          <div
            className="mt-1 text-[1.1rem] uppercase tracking-[0.12em] text-[#FF9900]"
            style={displayFont}
          >
            Decision Braid
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {votes.map((vote) => {
            const meta = getMagiStatusMeta(vote.status);
            return (
              <div
                key={vote.name}
                className="h-2.5 w-2.5"
                style={{ backgroundColor: meta.accent, boxShadow: `0 0 10px ${meta.soft}` }}
              />
            );
          })}
        </div>
      </div>

      <div className="relative grid gap-4">
        <div className="mx-auto w-full max-w-[19rem]">
          <ConsensusNode vote={votes[0]} slot="top" index={1} lines={nodeLines[0]} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <ConsensusNode vote={votes[1]} slot="left" index={2} lines={nodeLines[1]} />
          <ConsensusNode vote={votes[2]} slot="right" index={3} lines={nodeLines[2]} />
        </div>
      </div>
    </div>
  );
}

export function PhaseRailColumn({
  title,
  tick,
  offset,
}: {
  title: string;
  tick: number;
  offset: number;
}) {
  const dangerStart = 6 + ((tick + offset) % 2);

  return (
    <div className="border border-[#FF9900]/35 bg-black/85 px-2 py-3">
      <div
        className="mb-2 flex items-center justify-between border-b border-[#FF9900]/20 pb-2 text-[10px] uppercase tracking-[0.18em] text-[#FF9900]"
        style={displayFont}
      >
        <span>{title}</span>
        <span className="text-white/40" style={monoFont}>
          0{offset + 1}
        </span>
      </div>

      <div className="grid gap-1.5">
        {phaseLabels.map((label, index) => {
          const isDanger = index >= dangerStart;
          const isWarning = !isDanger && index === dangerStart - 1;
          const barColor = isDanger ? "#FF2B1D" : isWarning ? "#FF9900" : "#7FFF9F";

          return (
            <div
              key={`${title}-${label}`}
              className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-1.5"
            >
              <span className="text-[8px] uppercase tracking-[0.1em] text-[#FF9900]/85" style={monoFont}>
                {label}
              </span>
              <div className="relative h-4 overflow-hidden border border-[#FF9900]/20 bg-black/80">
                <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#FF9900]/65" />
                <div
                  className="absolute inset-y-0 left-0 transition-all duration-300"
                  style={{
                    width: isDanger ? "100%" : isWarning ? "86%" : "92%",
                    backgroundColor: barColor,
                    boxShadow: `0 0 12px ${barColor}33`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function GuildFeedTexture({
  label,
  stat,
  tint,
  onClick,
}: {
  label: string;
  stat: string;
  tint: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative h-full min-h-[7.5rem] w-full overflow-hidden bg-black text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF9900]"
    >
      <div className="absolute inset-0" style={{ background: tint }} />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent,transparent_3px,rgba(255,255,255,0.04)_3px,rgba(255,255,255,0.04)_6px)]" />
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10" />
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/10" />
      <div
        className="absolute right-2 top-2 border px-1.5 py-0.5 text-[9px] uppercase tracking-[0.16em] text-[#7FFF9F]"
        style={{
          ...monoFont,
          borderColor: "rgba(127,255,159,0.32)",
          backgroundColor: "rgba(0,0,0,0.68)",
        }}
      >
        {stat}
      </div>
      <div
        className="absolute bottom-2 left-2 border px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-white/80"
        style={{
          ...monoFont,
          borderColor: "rgba(255,255,255,0.2)",
          backgroundColor: "rgba(0,0,0,0.68)",
        }}
      >
        {label}
      </div>
    </button>
  );
}
