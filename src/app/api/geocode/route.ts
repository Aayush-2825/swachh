import { NextResponse } from "next/server"

interface NominatimResult {
  lat: string
  lon: string
  display_name: string
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")?.trim()

  if (!query) {
    return NextResponse.json({ message: "Query is required." }, { status: 400 })
  }

  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`,
    {
      headers: {
        "User-Agent": "swachh-bharat-civic-app/1.0",
      },
      cache: "no-store",
    }
  )

  if (!response.ok) {
    return NextResponse.json({ message: "Geocoding service unavailable." }, { status: 503 })
  }

  const data = (await response.json()) as NominatimResult[]
  const first = data[0]

  if (!first) {
    return NextResponse.json({ message: "No coordinates found for this location." }, { status: 404 })
  }

  return NextResponse.json({
    result: {
      latitude: Number(first.lat),
      longitude: Number(first.lon),
      label: first.display_name,
    },
  })
}
