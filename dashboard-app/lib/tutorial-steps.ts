import type { LucideIcon } from "lucide-react"
import { Ban, KeyRound, Send, ShieldCheck } from "lucide-react"

export type StepSide = "caller" | "receiver"

export interface TutorialStep {
  num: string
  title: string
  plain: string
  code: string
  codeNote: string
  Icon: LucideIcon
  side: StepSide
}

export const tutorialSteps: TutorialStep[] = [
  {
    num: "1",
    title: "Request a token",
    plain: "The agent asks Clerk for a short-lived token that proves who it is.",
    code: "clerk.m2m.createToken()",
    codeNote: "Returns an opaque token starting with mt_",
    Icon: KeyRound,
    side: "caller",
  },
  {
    num: "2",
    title: "Attach it to the request",
    plain: "The token goes in the Authorization header, just like a session cookie in a browser.",
    code: "Authorization: Bearer <token>",
    codeNote: "Standard HTTP header — works with any language or framework",
    Icon: Send,
    side: "caller",
  },
  {
    num: "3",
    title: "Verify on the other side",
    plain: "The receiving API asks Clerk: is this token real, current, and not revoked?",
    code: "clerk.m2m.verify({ token })",
    codeNote: "Returns the machine identity and scopes if valid",
    Icon: ShieldCheck,
    side: "receiver",
  },
  {
    num: "4",
    title: "Revoke anytime",
    plain: "Done with the token or suspect it leaked? Kill it instantly.",
    code: "clerk.m2m.revokeToken({ m2mTokenId })",
    codeNote: "All future requests with this token will be rejected",
    Icon: Ban,
    side: "caller",
  },
]
