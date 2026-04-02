"use client"

import { useEffect, useState } from "react"
import type { LogEntry } from "@/types/activity-log"

const POLL_MS = 2000

export function useActivityLog() {
  const [log, setLog] = useState<LogEntry[]>([])

  useEffect(() => {
    const poll = async () => {
      const res = await fetch("/api/log")
      if (res.ok) setLog(await res.json())
    }
    poll()
    const id = setInterval(poll, POLL_MS)
    return () => clearInterval(id)
  }, [])

  return log
}
