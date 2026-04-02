import { NextResponse } from "next/server"
import { getLog } from "@/lib/log"

export async function GET() {
  return NextResponse.json(getLog())
}
