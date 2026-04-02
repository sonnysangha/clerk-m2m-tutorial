"use client";

import { useEffect, useRef } from "react";
import { Radio } from "lucide-react";
import type { LogEntry } from "@/types/activity-log";
import { ActivityLogEntry } from "./ActivityLogEntry";

interface LiveActivitySectionProps {
  log: LogEntry[];
}

export function LiveActivitySection({ log }: LiveActivitySectionProps) {
  const prevLengthRef = useRef(0);
  const hasMountedRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    hasMountedRef.current = true;
  }, []);

  const newCount = hasMountedRef.current
    ? Math.max(0, log.length - prevLengthRef.current)
    : 0;

  useEffect(() => {
    prevLengthRef.current = log.length;
  }, [log.length]);

  useEffect(() => {
    if (newCount > 0 && scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [newCount]);

  const reversed = [...log].reverse();

  return (
    <section
      className="mt-14 border-t border-zinc-800 pt-10"
      aria-labelledby="live-heading"
    >
      <div className="flex items-center gap-2">
        {log.length > 0 ? (
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
        ) : (
          <Radio className="size-4 text-zinc-500" aria-hidden />
        )}
        <h2
          id="live-heading"
          className="text-sm font-semibold uppercase tracking-wider text-zinc-400"
        >
          Live activity
        </h2>
      </div>
      <p className="mt-1 text-xs text-zinc-600">
        Updates every few seconds while this page is open.
      </p>

      <div
        ref={scrollRef}
        className="mt-4 max-h-[min(72vh,calc(100vh-8rem))] space-y-3 overflow-y-auto overscroll-contain pr-1 [-webkit-overflow-scrolling:touch]"
      >
        {log.length === 0 ? (
          <div className="rounded-lg border border-zinc-800 bg-black p-4 text-sm text-zinc-600">
            <p>
              Nothing yet. In another terminal, run{" "}
              <code className="rounded bg-zinc-900 px-1.5 py-0.5 text-zinc-400">
                pnpm start
              </code>{" "}
              inside <span className="text-zinc-500">agent-service</span> to
              open the interactive CLI menu, then use the arrow keys to select
              an action.
            </p>
          </div>
        ) : (
          reversed.map((entry, i) => {
            const originalIndex = log.length - 1 - i;
            const isNew = i < newCount;

            return (
              <div
                key={`${entry.time}-${originalIndex}`}
                className={isNew ? "animate-activity-in" : ""}
                style={isNew ? { animationDelay: `${i * 80}ms` } : undefined}
              >
                <ActivityLogEntry entry={entry} />
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
