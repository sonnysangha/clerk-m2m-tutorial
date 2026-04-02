import type { LogEntry } from "@/types/activity-log"

const entries: LogEntry[] = []

export function addLog(entry: Omit<LogEntry, "time">) {
  entries.push({ ...entry, time: new Date().toISOString() })
}

export function getLog() {
  return entries
}
