import {
  Users,
  UserCheck,
  DollarSign,
  UserPlus,
  Database,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const summary = {
  totalUsers: 12_847,
  activeUsers: 8_934,
  newSignupsToday: 47,
  monthlyRecurringRevenue: 127_650.42,
  churnRate: 2.3,
};

const topPlans = [
  { plan: "Enterprise", users: 312, mrr: 74_880.0 },
  { plan: "Pro", users: 2_451, mrr: 36_765.0 },
  { plan: "Starter", users: 6_084, mrr: 16_005.42 },
];

const recentActivity = [
  {
    event: "user.signed_up",
    email: "j.martinez@acme.co",
    timestamp: "2026-04-01T09:14:22Z",
  },
  {
    event: "subscription.upgraded",
    email: "s.patel@globex.io",
    timestamp: "2026-04-01T09:11:05Z",
  },
  {
    event: "user.signed_up",
    email: "l.chen@initech.com",
    timestamp: "2026-04-01T09:08:41Z",
  },
];

const totalMrr = topPlans.reduce((sum, p) => sum + p.mrr, 0);

const eventStyles: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  "user.signed_up": {
    label: "Signup",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  "subscription.upgraded": {
    label: "Upgrade",
    color: "text-sky-400",
    bg: "bg-sky-400/10",
  },
};

export function AnalyticsPreview() {
  return (
    <section className="mt-12" aria-labelledby="preview-heading">
      <div className="relative mt-5 rounded-xl border border-dashed border-zinc-700 p-4 pt-8">
        <span className="absolute -top-3 left-4 rounded-full bg-zinc-900 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 ring-1 ring-zinc-700">
          Demo Dashboard
        </span>

        {/* Summary stat cards */}

        <p className="mt-1 max-w-2xl text-xs text-zinc-600">
          This is the data{" "}
          <code className="rounded bg-zinc-800 px-1 py-0.5 text-zinc-400">
            GET /api/analytics
          </code>{" "}
          returns when a valid M2M token is provided. The agent receives this
          JSON.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            icon={Users}
            label="Total Users"
            value={summary.totalUsers.toLocaleString()}
            trend="+12%"
            trendUp
          />
          <StatCard
            icon={UserCheck}
            label="Active Users"
            value={summary.activeUsers.toLocaleString()}
            trend="+8%"
            trendUp
          />
          <StatCard
            icon={DollarSign}
            label="MRR"
            value={`$${summary.monthlyRecurringRevenue.toLocaleString()}`}
            trend="+5.2%"
            trendUp
          />
          <StatCard
            icon={UserPlus}
            label="New Today"
            value={summary.newSignupsToday.toString()}
            trend="-2.1%"
            trendUp={false}
          />
        </div>

        {/* Signups bar chart */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {/* Plans breakdown */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
            <h3 className="text-xs font-semibold text-zinc-400">
              Revenue by plan
            </h3>
            <div className="mt-3 space-y-3">
              {topPlans.map((plan) => {
                const pct = (plan.mrr / totalMrr) * 100;
                return (
                  <div key={plan.plan}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-zinc-200">
                        {plan.plan}
                      </span>
                      <span className="tabular-nums text-zinc-400">
                        ${plan.mrr.toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1.5 flex-1 rounded-full bg-zinc-800">
                        <div
                          className="h-full rounded-full bg-emerald-500/70"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-14 text-right text-[10px] tabular-nums text-zinc-500">
                        {plan.users.toLocaleString()} users
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent activity */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
            <h3 className="text-xs font-semibold text-zinc-400">
              Recent activity
            </h3>
            <div className="mt-3 space-y-2.5">
              {recentActivity.map((entry, i) => {
                const style = eventStyles[entry.event] ?? {
                  label: entry.event,
                  color: "text-zinc-400",
                  bg: "bg-zinc-400/10",
                };
                return (
                  <div key={i} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${style.color} ${style.bg}`}
                    >
                      {style.label}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs text-zinc-300">
                        {entry.email}
                      </p>
                      <p className="text-[10px] text-zinc-600">
                        {new Date(entry.timestamp).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  trend,
  trendUp,
}: {
  icon: typeof Users;
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
}) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-3">
      <div className="flex items-center gap-2 text-zinc-500">
        <Icon className="size-3.5 shrink-0" aria-hidden />
        <p className="text-[11px]">{label}</p>
      </div>
      <p className="mt-1.5 text-lg font-semibold tabular-nums text-zinc-100">
        {value}
      </p>
      <div className="mt-1 flex items-center gap-0.5">
        {trendUp ? (
          <ArrowUpRight className="size-3 text-emerald-400" />
        ) : (
          <ArrowDownRight className="size-3 text-red-400" />
        )}
        <span
          className={`text-[10px] font-medium ${trendUp ? "text-emerald-400" : "text-red-400"}`}
        >
          {trend}
        </span>
      </div>
    </div>
  );
}
