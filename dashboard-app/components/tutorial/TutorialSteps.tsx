import { ArrowDown, ArrowRight, Bot, Server } from "lucide-react";
import { tutorialSteps, type StepSide } from "@/lib/tutorial-steps";

const sideConfig: Record<
  StepSide,
  { label: string; icon: typeof Bot; color: string; bg: string }
> = {
  caller: {
    label: "Agent service",
    icon: Bot,
    color: "text-sky-400",
    bg: "bg-sky-400/10",
  },
  receiver: {
    label: "Dashboard API",
    icon: Server,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
};

export function TutorialSteps() {
  return (
    <section className="mt-12" aria-labelledby="steps-heading">
      <h2
        id="steps-heading"
        className="text-sm font-semibold uppercase tracking-wider text-zinc-400"
      >
        The four-step flow
      </h2>
      <p className="mt-1 text-xs text-zinc-600">
        Every M2M call follows this pattern — request, send, verify, revoke.
      </p>
      <div className="mt-3 h-px bg-zinc-800" />

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        {tutorialSteps.map((s, i) => {
          const side = sideConfig[s.side];
          const SideIcon = side.icon;
          const isLast = i === tutorialSteps.length - 1;
          return (
            <>
              <div
                key={s.num}
                className="flex flex-col rounded-lg border border-zinc-800 bg-zinc-900 p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex size-8 items-center justify-center rounded-md bg-zinc-800 text-zinc-300">
                      <s.Icon className="size-4" aria-hidden />
                    </span>
                    <span className="text-xs font-bold text-zinc-500">
                      Step {s.num}
                    </span>
                  </div>
                  <div
                    className={`flex items-center gap-1 rounded-full px-2 py-0.5 ${side.bg}`}
                  >
                    <SideIcon className={`size-3 ${side.color}`} aria-hidden />
                    <span className={`text-[10px] font-medium ${side.color}`}>
                      {side.label}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-100">
                  {s.title}
                </p>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400">
                  {s.plain}
                </p>
                <div className="mt-3 border-t border-zinc-800 pt-3">
                  <code className="block rounded bg-zinc-950 px-2 py-1.5 font-mono text-[11px] text-emerald-400">
                    {s.code}
                  </code>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-600">
                    {s.codeNote}
                  </p>
                </div>
              </div>
              {!isLast && (
                <>
                  <div className="hidden lg:flex items-center justify-center px-2">
                    <ArrowRight className="size-5 text-zinc-700" />
                  </div>
                  <div className="flex lg:hidden items-center justify-center py-2">
                    <ArrowDown className="size-5 text-zinc-700" />
                  </div>
                </>
              )}
            </>
          );
        })}
      </div>
    </section>
  );
}
