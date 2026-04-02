import {
  ArrowRight,
  Bot,
  CheckCircle,
  Server,
  Shield,
  XCircle,
} from "lucide-react"
import type { LogEntry } from "@/types/activity-log"
import { httpStatusName } from "./activity-status"

interface ActivityRequestFlowVisualProps {
  entry: LogEntry
}

function FlowArrow({ label }: { label: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-1 self-stretch py-1"
      aria-hidden
    >
      <ArrowRight className="size-4 shrink-0 text-zinc-600" />
      <span className="max-w-[4.5rem] text-center text-[8px] font-medium uppercase leading-tight tracking-wide text-zinc-600">
        {label}
      </span>
    </div>
  )
}

function FlowStep({
  icon: Icon,
  title,
  subtitle,
  detail,
  tone,
}: {
  icon: typeof Bot
  title: string
  subtitle: string
  detail: string
  tone: "neutral" | "success" | "danger" | "warn"
}) {
  const border =
    tone === "success"
      ? "border-green-500/25 bg-green-500/5"
      : tone === "danger"
        ? "border-red-500/25 bg-red-500/5"
        : tone === "warn"
          ? "border-yellow-500/25 bg-yellow-500/5"
          : "border-zinc-700 bg-zinc-900/80"
  const iconClass =
    tone === "success"
      ? "text-green-400"
      : tone === "danger"
        ? "text-red-400"
        : tone === "warn"
          ? "text-yellow-400"
          : "text-zinc-400"

  return (
    <div
      className={`flex h-full min-w-0 flex-col items-center justify-start rounded-lg border px-1.5 py-2 text-center sm:px-2.5 sm:py-3 ${border}`}
    >
      <Icon className={`size-[1.15rem] shrink-0 sm:size-5 ${iconClass}`} aria-hidden />
      <p className="mt-1.5 text-[11px] font-semibold leading-tight text-zinc-200 sm:text-xs">
        {title}
      </p>
      <p className="mt-0.5 w-full break-words font-mono text-[9px] leading-snug text-zinc-500">
        {subtitle}
      </p>
      <p className="mt-1.5 flex-1 text-[10px] leading-snug text-zinc-500 sm:mt-2">
        {detail}
      </p>
    </div>
  )
}

export function ActivityRequestFlowVisual({ entry }: ActivityRequestFlowVisualProps) {
  const ok = entry.status === "verified"
  const revoked = entry.status === "revoked"
  const clerkDetail = ok
    ? "Says the token is valid."
    : revoked
      ? "Sees this token was revoked."
      : "Cannot accept this token."

  const outcomeTone = ok ? "success" : "danger"
  const OutcomeIcon = ok ? CheckCircle : XCircle
  const outcomeTitle = `${entry.httpStatus} ${httpStatusName(entry.httpStatus)}`
  const outcomeDetail = ok
    ? "Your route returns JSON (the demo uses fake analytics numbers)."
    : "Your route returns an error JSON body instead of the protected data."

  return (
    <section
      className="mt-3 rounded-lg border border-zinc-800/90 bg-black/35 p-3 sm:p-4"
      aria-label="Simplified diagram: caller, API, Clerk verify, then HTTP response"
    >
      <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
        What happened (picture)
      </p>
      <p className="mx-auto mb-3 max-w-2xl text-center text-[11px] leading-relaxed text-zinc-500 sm:text-xs">
        A normal HTTP request — the only “magic” is the{" "}
        <span className="font-mono text-zinc-400">Authorization</span> header and
        Clerk checking the token on the server.
      </p>

      {/* Full-width horizontal pipeline: four equal flex columns share the card width */}
      <div className="w-full overflow-x-auto [-webkit-overflow-scrolling:touch]">
        <div
          className="grid w-full min-w-[20rem] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-x-0.5 sm:min-w-0 sm:gap-x-1"
          role="presentation"
        >
          <FlowStep
            icon={Bot}
            title="Calling service"
            subtitle="HTTP client"
            detail="Sends GET with a Bearer token (the M2M token)."
            tone="neutral"
          />
          <FlowArrow label="internet" />
          <FlowStep
            icon={Server}
            title="This Next.js API"
            subtitle={entry.endpoint}
            detail="Your route handler runs. It reads the header and calls Clerk."
            tone="neutral"
          />
          <FlowArrow label="SDK call" />
          <FlowStep
            icon={Shield}
            title="Clerk"
            subtitle="m2m.verify()"
            detail={clerkDetail}
            tone={revoked ? "warn" : ok ? "success" : "warn"}
          />
          <FlowArrow label="response" />
          <FlowStep
            icon={OutcomeIcon}
            title="HTTP response"
            subtitle={outcomeTitle}
            detail={outcomeDetail}
            tone={outcomeTone}
          />
        </div>
      </div>
    </section>
  )
}
