import { ArrowRight, Bot, Server } from "lucide-react";

interface FlowVisualProps {
  callerMachineId?: string | null;
  receivingMachineId?: string | null;
}

export function FlowVisual({
  callerMachineId = null,
  receivingMachineId = null,
}: FlowVisualProps) {
  return (
    <section className="mt-10" aria-labelledby="flow-heading">
      <h2
        id="flow-heading"
        className="text-sm font-semibold uppercase tracking-wider text-zinc-400"
      >
        How it works
      </h2>
      <p className="mt-1 text-xs text-zinc-600">
        Two services, one trust handshake through Clerk.
      </p>
      <div className="mt-3 h-px bg-zinc-800" />

      <div className="mt-5 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-0">
        {/* Caller */}
        <div className="flex flex-1 flex-col items-center rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-5 text-center">
          <Bot className="size-8 text-sky-400" aria-hidden />
          <p className="mt-3 text-sm font-semibold text-zinc-100">
            External Agent service
          </p>
          <p className="mt-1 text-xs text-zinc-500">The caller</p>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400">
            Requests a token from Clerk, then sends it with every API call.
          </p>
          {callerMachineId && (
            <p className="mt-2 break-all rounded bg-zinc-800/60 px-2 py-1 font-mono text-[11px] text-sky-300/90">
              {callerMachineId}
            </p>
          )}
        </div>

        {/* Arrow */}
        <div className="flex flex-col items-center gap-1 px-4">
          <div className="flex items-center gap-1.5">
            <ArrowRight className="size-5 text-zinc-600" aria-hidden />
          </div>
          <p className="text-[10px] font-medium text-zinc-500">
            M2M bearer token
          </p>
          <p className="text-[10px] text-zinc-700 break-words w-18 text-center">
            to be verified with Clerk{" "}
            <span className="font-bold">m2m.verify()</span>
          </p>
        </div>

        {/* Receiver */}
        <div className="flex flex-1 flex-col items-center rounded-xl border border-emerald-800/40 bg-emerald-950/25 px-5 py-5 text-center">
          <Server className="size-8 text-emerald-400" aria-hidden />
          <p className="mt-3 text-sm font-semibold text-zinc-100">
            This Dashboard API
          </p>
          <p className="mt-1 text-xs text-emerald-400/90">The receiver</p>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400">
            Checks the token with Clerk before returning any data.
          </p>
          {receivingMachineId && (
            <p className="mt-2 break-all rounded bg-emerald-900/30 px-2 py-1 font-mono text-[11px] text-emerald-300/90">
              {receivingMachineId}
            </p>
          )}
        </div>
      </div>

      {!callerMachineId && !receivingMachineId && (
        <p className="mt-3 text-center text-[11px] text-zinc-600">
          Run{" "}
          <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-400">
            pnpm demo
          </code>{" "}
          in <span className="text-zinc-500">agent-service/</span> to see live
          machine IDs appear above.
        </p>
      )}
    </section>
  );
}
