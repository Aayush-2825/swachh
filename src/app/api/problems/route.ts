import { NextResponse } from "next/server"

import { createProblem, listProblems } from "@/lib/server/firebase-problem-store"
import type { ProblemCreatePayload } from "@/lib/problem-types"

const FIRESTORE_FIELD_BYTE_LIMIT = 1_048_487

export async function GET() {
  const problems = await listProblems()
  return NextResponse.json({ problems })
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<ProblemCreatePayload>

  if (!body.locationText?.trim() || !body.description?.trim()) {
    return NextResponse.json(
      { message: "locationText and description are required." },
      { status: 400 }
    )
  }

  const normalizedImageUrl = body.imageUrl?.trim() ? body.imageUrl : undefined
  if (normalizedImageUrl) {
    const imageUrlBytes = Buffer.byteLength(normalizedImageUrl, "utf8")
    if (imageUrlBytes > FIRESTORE_FIELD_BYTE_LIMIT) {
      return NextResponse.json(
        { message: "Image is too large to store. Please upload a smaller image (about 750KB or less)." },
        { status: 400 }
      )
    }
  }

  const created = await createProblem({
    title: body.title,
    name: body.name,
    locationText: body.locationText,
    description: body.description,
    imageUrl: normalizedImageUrl,
    latitude: body.latitude,
    longitude: body.longitude,
  })

  return NextResponse.json({ problem: created }, { status: 201 })
}
