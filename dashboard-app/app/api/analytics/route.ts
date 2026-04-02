import { clerkClient } from "@clerk/nextjs/server"
import { NextRequest, NextResponse } from "next/server"
import { addLog } from "@/lib/log"

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization")
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : ""

  try {
    // --- M2M token verification ---
    const client = await clerkClient()
    const verified = await client.m2m.verify({ token })
    // -----------------------------

    if (verified.revoked) {
      addLog({
        status: "revoked",
        machine: verified.subject,
        tokenId: verified.id,
        scopes: verified.scopes,
        endpoint: "/api/analytics",
        httpStatus: 401,
        reason: "Token was previously revoked",
      })
      return NextResponse.json({ error: "Token revoked" }, { status: 401 })
    }

    addLog({
      status: "verified",
      machine: verified.subject,
      tokenId: verified.id,
      scopes: verified.scopes,
      endpoint: "/api/analytics",
      httpStatus: 200,
      reason: "Token verified successfully by clerk.m2m.verify()",
    })
    return NextResponse.json({
      machine: verified.subject,
      scopes: verified.scopes,
      data: {
        summary: {
          totalUsers: 12_847,
          activeUsers: 8_934,
          newSignupsToday: 47,
          monthlyRecurringRevenue: 127_650.42,
          churnRate: 2.3,
        },
        signupsByDay: [
          { date: "2026-03-26", count: 38 },
          { date: "2026-03-27", count: 52 },
          { date: "2026-03-28", count: 41 },
          { date: "2026-03-29", count: 63 },
          { date: "2026-03-30", count: 55 },
          { date: "2026-03-31", count: 49 },
          { date: "2026-04-01", count: 47 },
        ],
        topPlansByRevenue: [
          { plan: "Enterprise", users: 312, mrr: 74_880.0 },
          { plan: "Pro", users: 2_451, mrr: 36_765.0 },
          { plan: "Starter", users: 6_084, mrr: 16_005.42 },
        ],
        recentActivity: [
          { event: "user.signed_up", email: "j.martinez@acme.co", timestamp: "2026-04-01T09:14:22Z" },
          { event: "subscription.upgraded", email: "s.patel@globex.io", timestamp: "2026-04-01T09:11:05Z" },
          { event: "user.signed_up", email: "l.chen@initech.com", timestamp: "2026-04-01T09:08:41Z" },
        ],
      },
    })
  } catch {
    addLog({
      status: "rejected",
      machine: "unknown",
      tokenId: null,
      scopes: [],
      endpoint: "/api/analytics",
      httpStatus: 401,
      reason: "Token failed verification (invalid, malformed, or expired)",
    })
    return NextResponse.json({ error: "Invalid or expired token" }, { status: 401 })
  }
}
