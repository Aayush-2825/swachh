import { NextRequest, NextResponse } from "next/server"

import { logoutAdmin } from "@/lib/server/firebase-problem-store"

export async function POST(request: NextRequest) {
  const token = request.cookies.get("sb_admin")?.value
  logoutAdmin(token)

  const response = NextResponse.json({ ok: true })
  response.cookies.set("sb_admin", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  })

  return response
}
