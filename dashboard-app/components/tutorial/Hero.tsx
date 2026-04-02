import { Zap } from "lucide-react";

export function Hero() {
  return (
    <header className="text-center sm:text-left">
      <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
        <Zap className="size-3.5 text-zinc-500" aria-hidden />
        Hands-on demo
      </div>
      <h1 className="mt-4 text-3xl font-bold text-zinc-100">
        Clerk M2M Tokens Demo
      </h1>
      <h2 className="mt-2 mb-8 text-green-400">
        How one server proves its identity to another - Think of it like an
        employee badge for your backend services — no human login needed.
      </h2>

      <p className="mt-3 max-w-2xl text-zinc-400">
        This demo shows Clerk&apos;s{" "}
        <strong className="text-zinc-300">
          machine-to-machine (M2M) tokens
        </strong>{" "}
        in action. An agent service requests a token, calls this dashboard API
        with it, and Clerk verifies the token is real. You can then revoke the
        token and watch the next request get rejected — all in real time.
      </p>
    </header>
  );
}
