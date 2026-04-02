import {
  Bot,
  RefreshCcw,
  Server,
  ArrowRight,
  Webhook,
  MonitorSmartphone,
  FileText,
} from "lucide-react";

const useCases = [
  {
    icon: Bot,
    from: "AI Agent",
    to: "Your API",
    example: "An agent fetches data or triggers actions — no user logged in.",
    color: "text-violet-400",
  },
  {
    icon: RefreshCcw,
    from: "Cron Job",
    to: "Data Service",
    example: "A scheduled task syncs customer data between services overnight.",
    color: "text-sky-400",
  },
  {
    icon: Server,
    from: "Billing Service",
    to: "User Service",
    example: "One backend checks subscription status from another backend.",
    color: "text-emerald-400",
  },
  {
    icon: Webhook,
    from: "Webhook Worker",
    to: "Inventory Service",
    example:
      "After processing a payment event, update stock in another service.",
    color: "text-amber-400",
  },
  {
    icon: MonitorSmartphone,
    from: "CI Pipeline",
    to: "Deploy Service",
    example: "A build server triggers a deployment on your infrastructure.",
    color: "text-cyan-400",
  },
  {
    icon: FileText,
    from: "Report Generator",
    to: "Analytics API",
    example:
      "A nightly job pulls metrics to build PDF reports — no dashboard needed.",
    color: "text-rose-400",
  },
];

export function UseCases() {
  return (
    <section className="mt-12" aria-labelledby="use-cases-heading">
      <h2
        id="use-cases-heading"
        className="text-sm font-semibold uppercase tracking-wider text-zinc-400"
      >
        When do you need M2M?
      </h2>
      <p className="mt-1 text-xs text-zinc-600">
        Any time a service needs to call another service — without a user
        clicking &quot;Sign in&quot;.
      </p>
      <div className="mt-3 h-px bg-zinc-800" />

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {useCases.map((uc) => (
          <div
            key={uc.example}
            className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4"
          >
            <div className="flex items-center justify-center gap-2 text-xs font-medium">
              <span className={`flex items-center gap-1.5 ${uc.color}`}>
                <uc.icon className="size-3.5" />
                {uc.from}
              </span>
              <ArrowRight className="size-3 text-zinc-600" />
              <span className="text-zinc-300">{uc.to}</span>
            </div>
            <p className="mt-3 text-center text-xs leading-relaxed text-zinc-500">
              {uc.example}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
