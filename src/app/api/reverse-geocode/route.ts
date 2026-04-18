import { NextResponse } from "next/server"

interface NominatimReverseResult {
  lat: string
  lon: string
  display_name: string
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const latitude = searchParams.get("lat")?.trim()
  const longitude = searchParams.get("lon")?.trim()

  if (!latitude || !longitude) {
    return NextResponse.json({ message: "Latitude and longitude are required." }, { status: 400 })
  }

  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}`,
    {
      headers: {
        "User-Agent": "swachh-bharat-civic-app/1.0",
      },
      cache: "no-store",
    }
  )

  if (!response.ok) {
    return NextResponse.json({ message: "Reverse geocoding service unavailable." }, { status: 503 })
  }

  const data = (await response.json()) as NominatimReverseResult | undefined

  if (!data?.display_name) {
    return NextResponse.json({ message: "No location label found for these coordinates." }, { status: 404 })
  }

  return NextResponse.json({
    result: {
      latitude: Number(data.lat),
      longitude: Number(data.lon),
      label: data.display_name,
    },
  })
}
