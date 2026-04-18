import { NextResponse } from "next/server"

import { loginAdmin } from "@/lib/server/firebase-problem-store"
import type { AdminCredentials } from "@/lib/problem-types"

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<AdminCredentials>

  if (!body.email?.trim() || !body.password) {
    return NextResponse.json({ message: "Email and password are required." }, { status: 400 })
  }

  const token = loginAdmin({ email: body.email, password: body.password })
  if (!token) {
    return NextResponse.json({ message: "Invalid credentials." }, { status: 401 })
  }

  const response = NextResponse.json({ ok: true, token })
  response.cookies.set("sb_admin", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })

  return response
}
