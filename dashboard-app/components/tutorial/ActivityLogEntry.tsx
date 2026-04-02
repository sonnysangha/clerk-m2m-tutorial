import TimeAgo from "react-timeago"
import type { LogEntry } from "@/types/activity-log"
import { ActivityRequestFlowVisual } from "./ActivityRequestFlowVisual"
import {
  activityStatusStyle,
  humanHeadline,
  httpStatusExplanation,
  httpStatusName,
} from "./activity-status"

interface ActivityLogEntryProps {
  entry: LogEntry
}

export function ActivityLogEntry({ entry }: ActivityLogEntryProps) {
  const cfg = activityStatusStyle[entry.status]

  return (
    <article
      className={`rounded-lg border ${cfg.border} ${cfg.bg} p-4`}
      aria-label={`${cfg.label}: ${humanHeadline(entry.status)}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={`text-xs font-bold ${cfg.color}`}>{cfg.label}</span>
        <time className="text-xs text-zinc-500" dateTime={entry.time}>
          <TimeAgo date={entry.time} minPeriod={1} />
        </time>
      </div>
      <p className="mt-2 font-sans text-sm text-zinc-200">
        {humanHeadline(entry.status)}
      </p>
      <ActivityRequestFlowVisual entry={entry} />
      <div className="mt-3 space-y-1 border-t border-zinc-800/60 pt-3 font-mono text-xs">
        <div className="space-y-1">
          <p>
            <span className="text-zinc-500">http </span>
            <span className="tabular-nums text-zinc-300">{entry.httpStatus}</span>
            <span className="font-sans text-zinc-400">
              {" "}
              — {httpStatusName(entry.httpStatus)}
            </span>
          </p>
          <p className="font-sans text-[11px] leading-relaxed text-zinc-500">
            {httpStatusExplanation(entry.httpStatus)}
          </p>
        </div>
        <p>
          <span className="text-zinc-500">endpoint </span>
          <span className="text-zinc-300">{entry.endpoint}</span>
        </p>
        <p>
          <span className="text-zinc-500">machine </span>
          <span className="text-zinc-300">{entry.machine}</span>
        </p>
        {entry.tokenId && (
          <p>
            <span className="text-zinc-500">token </span>
            <span className="text-zinc-300">{entry.tokenId}</span>
          </p>
        )}
        {entry.scopes.length > 0 && (
          <p>
            <span className="text-zinc-500">scopes </span>
            <span className="text-zinc-300">{entry.scopes.join(", ")}</span>
          </p>
        )}
        <p className="pt-1 font-sans text-xs text-zinc-500">{entry.reason}</p>
      </div>

      {entry.status === "verified" && (
        <div className="mt-3 border-t border-zinc-800/60 pt-3">
          <p className="text-[11px] font-medium text-zinc-500">Response body</p>
          <pre className="mt-1.5 max-h-40 overflow-auto rounded bg-zinc-950 p-2.5 font-mono text-[10px] leading-relaxed text-emerald-400/90">
            {JSON.stringify(
              {
                machine: entry.machine,
                scopes: entry.scopes,
                data: {
                  summary: {
                    totalUsers: 12847,
                    activeUsers: 8934,
                    newSignupsToday: 47,
                    monthlyRecurringRevenue: 127650.42,
                    churnRate: 2.3,
                  },
                  signupsByDay: [
                    { date: "2026-03-26", count: 38 },
                    { date: "2026-03-27", count: 52 },
                    { date: "2026-03-28", count: 41 },
                    { date: "2026-03-29", count: 63 },
                    { date: "2026-03-30", count: 55 },
                    { date: "2026-03-31", count: 49 },
                    { date: "2026-04-01", count: 47 },
                  ],
                  topPlansByRevenue: [
                    { plan: "Enterprise", users: 312, mrr: 74880 },
                    { plan: "Pro", users: 2451, mrr: 36765 },
                    { plan: "Starter", users: 6084, mrr: 16005.42 },
                  ],
                  recentActivity: [
                    { event: "user.signed_up", email: "j.martinez@acme.co" },
                    { event: "subscription.upgraded", email: "s.patel@globex.io" },
                    { event: "user.signed_up", email: "l.chen@initech.com" },
                  ],
                },
              },
              null,
              2
            )}
          </pre>
        </div>
      )}
    </article>
  )
}
