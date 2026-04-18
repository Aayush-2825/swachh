import { NextResponse } from "next/server"

import { getProblemById, isAdminTokenValid, patchProblem, removeProblem } from "@/lib/server/firebase-problem-store"
import type { ProblemPatchPayload } from "@/lib/problem-types"

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  const problem = await getProblemById(id)

  if (!problem) {
    return NextResponse.json({ message: "Problem not found." }, { status: 404 })
  }

  return NextResponse.json({ problem })
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const token = request.headers.get("x-admin-token") ?? undefined
  if (!isAdminTokenValid(token)) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 })
  }

  const { id } = await context.params
  const body = (await request.json()) as ProblemPatchPayload

  const updated = await patchProblem(id, body)
  if (!updated) {
    return NextResponse.json({ message: "Problem not found." }, { status: 404 })
  }

  return NextResponse.json({ problem: updated })
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const token = request.headers.get("x-admin-token") ?? undefined
  if (!isAdminTokenValid(token)) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 })
  }

  const { id } = await context.params
  const removed = await removeProblem(id)

  if (!removed) {
    return NextResponse.json({ message: "Problem not found." }, { status: 404 })
  }

  return NextResponse.json({ ok: true })
}
