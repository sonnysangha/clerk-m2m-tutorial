"use client";

import { useMemo } from "react";
import { AnalyticsPreview } from "@/components/tutorial/AnalyticsPreview";
import { FlowVisual } from "@/components/tutorial/FlowVisual";
import { Hero } from "@/components/tutorial/Hero";
import { LiveActivitySection } from "@/components/tutorial/LiveActivitySection";
import { TutorialSteps } from "@/components/tutorial/TutorialSteps";
import { UseCases } from "@/components/tutorial/UseCases";
import { PermissionsNote } from "@/components/tutorial/PermissionsNote";
import { useActivityLog } from "@/hooks/useActivityLog";

export default function DashboardPage() {
  const log = useActivityLog();

  const callerMachineId = useMemo(() => {
    const entry = [...log].reverse().find((e) => e.machine !== "unknown");
    return entry?.machine ?? null;
  }, [log]);

  const receivingMachineId = useMemo(() => {
    const entry = [...log].reverse().find((e) => e.scopes.length > 0);
    return entry?.scopes[0] ?? null;
  }, [log]);

  return (
    <div className="min-h-screen bg-zinc-950 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="min-w-0">
          <Hero />
          <FlowVisual
            callerMachineId={callerMachineId}
            receivingMachineId={receivingMachineId}
          />
          <TutorialSteps />
          <UseCases />
          <PermissionsNote />
          <AnalyticsPreview />
        </div>
        <LiveActivitySection log={log} />
      </div>
    </div>
  );
}
