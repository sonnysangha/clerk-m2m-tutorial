export type ActivityStatus = "verified" | "revoked" | "rejected"

export interface LogEntry {
  time: string
  status: ActivityStatus
  machine: string
  tokenId: string | null
  scopes: string[]
  endpoint: string
  httpStatus: number
  reason: string
}
