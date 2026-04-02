import { Info } from "lucide-react";

function CodeBlock() {
  const kw = "text-violet-400";
  const fn = "text-sky-300";
  const str = "text-amber-300";
  const cm = "text-zinc-600 italic";
  const type = "text-emerald-400";
  const num = "text-amber-400";
  const op = "text-zinc-400";
  const plain = "text-zinc-300";
  const prop = "text-sky-200";

  return (
    <pre className="overflow-x-auto text-[12px] leading-[1.7]">
      <code>
        <Line>
          <T c={kw}>export</T> <T c={kw}>async</T> <T c={kw}>function</T>{" "}
          <T c={fn}>GET</T>
          <T c={op}>(</T>
          <T c={plain}>req</T>
          <T c={op}>:</T> <T c={type}>NextRequest</T>
          <T c={op}>)</T> <T c={op}>{"{"}</T>
        </Line>
        <Line>
          {"  "}
          <T c={kw}>const</T> <T c={plain}>token</T> <T c={op}>=</T>{" "}
          <T c={plain}>req</T>
          <T c={op}>.</T>
          <T c={prop}>headers</T>
          <T c={op}>.</T>
          <T c={fn}>get</T>
          <T c={op}>(</T>
          <T c={str}>&quot;authorization&quot;</T>
          <T c={op}>)?.</T>
          <T c={fn}>slice</T>
          <T c={op}>(</T>
          <T c={num}>7</T>
          <T c={op}>);</T>
        </Line>
        <Empty />
        <Line>
          {"  "}
          <T c={cm}>
            {"// Step 1: Clerk verifies the token is real & not revoked"}
          </T>
        </Line>
        <Line>
          {"  "}
          <T c={kw}>const</T> <T c={plain}>client</T> <T c={op}>=</T>{" "}
          <T c={kw}>await</T> <T c={fn}>clerkClient</T>
          <T c={op}>();</T>
        </Line>
        <Line>
          {"  "}
          <T c={kw}>const</T> <T c={plain}>verified</T> <T c={op}>=</T>{" "}
          <T c={kw}>await</T> <T c={plain}>client</T>
          <T c={op}>.</T>
          <T c={prop}>m2m</T>
          <T c={op}>.</T>
          <T c={fn}>verify</T>
          <T c={op}>{"({ "}</T>
          <T c={plain}>token</T>
          <T c={op}>{" });"}</T>
        </Line>
        <Empty />
        <Line>
          {"  "}
          <T c={cm}>{"// Step 2: YOU decide what this machine can do"}</T>
        </Line>
        <Line>
          {"  "}
          <T c={kw}>const</T> <T c={plain}>allowedMachines</T> <T c={op}>=</T>{" "}
          <T c={op}>[</T>
          <T c={str}>&quot;mch_agent_analytics&quot;</T>
          <T c={op}>];</T>
        </Line>
        <Empty />
        <Line>
          {"  "}
          <T c={kw}>if</T> <T c={op}>(!</T>
          <T c={plain}>allowedMachines</T>
          <T c={op}>.</T>
          <T c={fn}>includes</T>
          <T c={op}>(</T>
          <T c={plain}>verified</T>
          <T c={op}>.</T>
          <T c={prop}>subject</T>
          <T c={op}>))</T> <T c={op}>{"{"}</T>
        </Line>
        <Line>
          {"    "}
          <T c={kw}>return</T> <T c={type}>Response</T>
          <T c={op}>.</T>
          <T c={fn}>json</T>
          <T c={op}>({"{ "}</T>
          <T c={prop}>error</T>
          <T c={op}>:</T> <T c={str}>&quot;Forbidden&quot;</T>
          <T c={op}>{" }, { "}</T>
          <T c={prop}>status</T>
          <T c={op}>:</T> <T c={num}>403</T>
          <T c={op}>{" });"}</T>
        </Line>
        <Line>
          {"  "}
          <T c={op}>{"}"}</T>
        </Line>
        <Empty />
        <Line>
          {"  "}
          <T c={cm}>
            {"// Machine is authenticated + authorized — return data"}
          </T>
        </Line>
        <Line>
          {"  "}
          <T c={kw}>return</T> <T c={type}>Response</T>
          <T c={op}>.</T>
          <T c={fn}>json</T>
          <T c={op}>({"{ "}</T>
          <T c={prop}>data</T>
          <T c={op}>:</T> <T c={plain}>analytics</T>
          <T c={op}>{" });"}</T>
        </Line>
        <Line>
          <T c={op}>{"}"}</T>
        </Line>
      </code>
    </pre>
  );
}

function Line({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}

function Empty() {
  return <div>{"\u00A0"}</div>;
}

function T({ c, children }: { c: string; children: React.ReactNode }) {
  return <span className={c}>{children}</span>;
}

export function PermissionsNote() {
  return (
    <section className="mt-12" aria-labelledby="permissions-heading">
      <h2
        id="permissions-heading"
        className="text-sm font-semibold uppercase tracking-wider text-zinc-400"
      >
        What about permissions?
      </h2>
      <p className="mt-1 text-xs text-zinc-600">
        M2M proves identity — your code decides what each machine can do.
      </p>
      <div className="mt-3 h-px bg-zinc-800" />

      {/* Callout */}
      <div className="mt-4 rounded-lg border border-amber-500/20 bg-amber-400/5 px-4 py-3">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 size-4 shrink-0 text-amber-400" />
          <p className="text-sm leading-relaxed text-zinc-300">
            <span className="font-medium text-amber-300">
              M2M handles authentication, not authorization.
            </span>{" "}
            Clerk verifies the token is valid and tells you{" "}
            <em>which machine</em> sent the request. Deciding what that machine
            is <em>allowed</em> to do is up to your code.
          </p>
        </div>
      </div>

      {/* Two-column: how it works + code */}
      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        {/* Left — breakdown */}
        <div className="space-y-3 lg:col-span-2">
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              What Clerk does
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-emerald-400" />
                Verifies the token is valid and not revoked
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-emerald-400" />
                Returns the machine identity (
                <code className="text-violet-400">subject</code>)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-emerald-400" />
                Returns which machines it can talk to (
                <code className="text-violet-400">scopes</code>)
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              What you do
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-amber-400" />
                Decide which machines can access each endpoint
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-amber-400" />
                Check <code className="text-violet-400">verified.subject</code>{" "}
                or <code className="text-violet-400">claims</code> in your API
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-amber-400" />
                Return <code className="text-zinc-300">403</code> if the machine
                shouldn&apos;t have access
              </li>
            </ul>
          </div>
        </div>

        {/* Right — syntax-highlighted code */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 lg:col-span-3">
          <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
            <span className="size-2 rounded-full bg-emerald-500/60" />
            api/analytics/route.ts
          </div>
          <div className="mt-3">
            <CodeBlock />
          </div>
        </div>
      </div>
    </section>
  );
}
