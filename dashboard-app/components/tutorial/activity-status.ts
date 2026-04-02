import type { ActivityStatus } from "@/types/activity-log"

export const activityStatusStyle: Record<
  ActivityStatus,
  { label: string; color: string; bg: string; border: string }
> = {
  verified: {
    label: "Allowed",
    color: "text-green-400",
    bg: "bg-green-400/10",
    border: "border-green-400/20",
  },
  revoked: {
    label: "Blocked (revoked)",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/20",
  },
  rejected: {
    label: "Blocked",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20",
  },
}

export function humanHeadline(status: ActivityStatus): string {
  switch (status) {
    case "verified":
      return "Access allowed — Clerk confirmed this machine and the token was still valid."
    case "revoked":
      return "Access denied — this token was revoked, so it can no longer be used."
    case "rejected":
      return "Access denied — the token was missing, invalid, or could not be verified."
  }
}

/** Standard HTTP reason phrase (RFC-style), for display next to the numeric code. */
export function httpStatusName(code: number): string {
  switch (code) {
    case 200:
      return "OK"
    case 401:
      return "Unauthorized"
    case 403:
      return "Forbidden"
    case 404:
      return "Not Found"
    case 500:
      return "Internal Server Error"
    default:
      if (code >= 500) return "Server Error"
      if (code >= 400) return "Client Error"
      if (code >= 300) return "Redirect"
      if (code >= 200) return "Success"
      return "Unknown"
  }
}

/** Plain-language meaning for tutorial readers (this demo mostly uses 200 and 401). */
export function httpStatusExplanation(code: number): string {
  switch (code) {
    case 200:
      return "The API accepted the request and returned a response body (everything worked)."
    case 401:
      return "The caller was not authenticated with a valid token — missing header, bad token, expired, or revoked. (401 is “who are you?”; 403 Forbidden is “I know you, but you may not do this.”)"
    case 403:
      return "The caller was recognized but is not allowed to perform this action."
    case 404:
      return "No resource exists at this URL."
    case 500:
      return "The server hit an unexpected error while handling the request."
    default:
      return `HTTP status ${code}.`
  }
}
