"use client"

import * as React from "react"
import Image from "next/image"
import { IconCurrentLocation, IconImageInPicture, IconMapPin, IconUpload } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Map, MapControls, MapMarker, MarkerContent } from "@/components/ui/map"
import type { ProblemCreatePayload } from "@/lib/problem-types"

interface ProblemFormProps {
  onSubmit: (payload: ProblemCreatePayload) => Promise<{ ok: boolean; message?: string }>
}

interface Errors {
  locationText?: string
  description?: string
  image?: string
  form?: string
}

const MAX_IMAGE_FILE_BYTES = 750 * 1024
const MAX_IMAGE_DATA_URL_BYTES = 1_000_000

async function readAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error("Failed to read image"))
    reader.readAsDataURL(file)
  })
}

export function ProblemForm({ onSubmit }: ProblemFormProps) {
  const [name, setName] = React.useState("")
  const [locationText, setLocationText] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [imageUrl, setImageUrl] = React.useState<string | undefined>()
  const [imageName, setImageName] = React.useState("")
  const [errors, setErrors] = React.useState<Errors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [resolvingCoordinates, setResolvingCoordinates] = React.useState(false)
  const [success, setSuccess] = React.useState("")
  const [coordinates, setCoordinates] = React.useState<{ latitude: number; longitude: number } | null>(
    null
  )

  async function assignPhoto(file: File | null) {
    if (!file) {
      setImageUrl(undefined)
      setImageName("")
      return
    }

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, image: "Only image uploads are supported." }))
      return
    }

    if (file.size > MAX_IMAGE_FILE_BYTES) {
      setErrors((prev) => ({ ...prev, image: "Image must be 750KB or smaller." }))
      return
    }

    const encoded = await readAsDataUrl(file)
    if (new TextEncoder().encode(encoded).length > MAX_IMAGE_DATA_URL_BYTES) {
      setErrors((prev) => ({ ...prev, image: "Image is too large after encoding. Please upload a smaller image." }))
      return
    }

    setImageUrl(encoded)
    setImageName(file.name)
    setErrors((prev) => ({ ...prev, image: undefined }))
  }

  function validate() {
    const next: Errors = {}

    if (!locationText.trim()) {
      next.locationText = "Location is required."
    }
    if (!description.trim()) {
      next.description = "Problem description is required."
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSuccess("")

    if (!validate()) {
      return
    }

    setSubmitting(true)

    let submitCoordinates = coordinates
    if (!submitCoordinates) {
      const geoResponse = await fetch(`/api/geocode?q=${encodeURIComponent(locationText.trim())}`, {
        cache: "no-store",
      })

      if (geoResponse.ok) {
        const geoData = (await geoResponse.json()) as {
          result: { latitude: number; longitude: number; label: string }
        }
        submitCoordinates = {
          latitude: geoData.result.latitude,
          longitude: geoData.result.longitude,
        }
        setCoordinates(submitCoordinates)
      }
    }

    const result = await onSubmit({
      title: description.trim().slice(0, 48),
      name,
      locationText,
      description,
      imageUrl,
      latitude: submitCoordinates?.latitude,
      longitude: submitCoordinates?.longitude,
    })
    setSubmitting(false)

    if (!result.ok) {
      setErrors((prev) => ({ ...prev, form: result.message ?? "Unable to submit report." }))
      return
    }

    setName("")
    setLocationText("")
    setDescription("")
    setImageName("")
    setImageUrl(undefined)
    setCoordinates(null)
    setErrors({})
    setSuccess("Your issue was submitted successfully.")
  }

  async function resolveCoordinates() {
    if (!locationText.trim()) {
      setErrors((prev) => ({ ...prev, locationText: "Location is required to resolve coordinates." }))
      return
    }

    setResolvingCoordinates(true)
    setErrors((prev) => ({ ...prev, form: undefined }))

    const response = await fetch(`/api/geocode?q=${encodeURIComponent(locationText.trim())}`, {
      cache: "no-store",
    })

    setResolvingCoordinates(false)

    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as { message?: string } | null
      setErrors((prev) => ({
        ...prev,
        form: data?.message ?? "Unable to fetch coordinates for this location.",
      }))
      return
    }

    const data = (await response.json()) as {
      result: { latitude: number; longitude: number; label: string }
    }

    setCoordinates({
      latitude: data.result.latitude,
      longitude: data.result.longitude,
    })

    if (!locationText.trim()) {
      setLocationText(data.result.label)
    }
  }

  async function resolveLiveLocation(coords: { longitude: number; latitude: number }) {
    setCoordinates({ latitude: coords.latitude, longitude: coords.longitude })

    const response = await fetch(
      `/api/reverse-geocode?lat=${encodeURIComponent(String(coords.latitude))}&lon=${encodeURIComponent(String(coords.longitude))}`,
      { cache: "no-store" }
    )

    if (!response.ok) {
      return
    }

    const data = (await response.json()) as {
      result: { latitude: number; longitude: number; label: string }
    }

    setLocationText(data.result.label)
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] sm:p-6"
    >
      <FieldGroup className="gap-5">
        <div className="grid gap-5 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="problem-name">Name (Optional)</FieldLabel>
            <FieldContent>
              <Input
                id="problem-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
              />
            </FieldContent>
          </Field>

          <Field data-invalid={errors.locationText ? true : undefined}>
            <FieldLabel htmlFor="problem-location">Location</FieldLabel>
            <FieldContent>
              <Input
                id="problem-location"
                value={locationText}
                onChange={(event) => setLocationText(event.target.value)}
                placeholder="Rajpath, New Delhi"
                aria-invalid={errors.locationText ? true : undefined}
              />
              <div className="mt-2 flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={resolvingCoordinates}
                  onClick={() => {
                    void resolveCoordinates()
                  }}
                >
                  <IconCurrentLocation size={18} stroke={1.5} data-icon="inline-start" />
                  {resolvingCoordinates ? "Resolving..." : "Get Exact Coordinates"}
                </Button>
                {coordinates ? (
                  <span className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                    {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}
                  </span>
                ) : null}
              </div>
              <FieldDescription className="inline-flex items-center gap-1.5">
                <IconMapPin size={18} stroke={1.5} />
                Geocoding enabled placeholder for precise civic routing.
              </FieldDescription>
            </FieldContent>
          </Field>
        </div>

        <Card className="h-72 overflow-hidden rounded-lg p-0">
          <Map
            center={coordinates ? [coordinates.longitude, coordinates.latitude] : [78.9629, 20.5937]}
            zoom={coordinates ? 13 : 4}
            className="h-full w-full"
          >
            <MapControls
              showZoom
              showCompass
              showLocate
              showFullscreen
              onLocate={(coords) => {
                void resolveLiveLocation(coords)
              }}
            />
            {coordinates ? (
              <MapMarker
                longitude={coordinates.longitude}
                latitude={coordinates.latitude}
                draggable
                onDragEnd={(lngLat) => {
                  void resolveLiveLocation({ longitude: lngLat.lng, latitude: lngLat.lat })
                }}
              >
                <MarkerContent>
                  <div className="rounded-full border-2 border-white bg-primary p-1.5 shadow-lg" />
                </MarkerContent>
              </MapMarker>
            ) : null}
          </Map>
        </Card>

        <Field data-invalid={errors.description ? true : undefined}>
          <FieldLabel htmlFor="problem-description">Problem Description</FieldLabel>
          <FieldContent>
            <Textarea
              id="problem-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={6}
              placeholder="Overflowing waste bin near park entrance"
              aria-invalid={errors.description ? true : undefined}
            />
          </FieldContent>
        </Field>

        <Field data-invalid={errors.image ? true : undefined}>
          <FieldLabel htmlFor="problem-photo">Photo Upload (Optional)</FieldLabel>
          <FieldContent>
            <label
              htmlFor="problem-photo"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault()
                const file = event.dataTransfer.files?.[0] ?? null
                void assignPhoto(file)
              }}
              className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-input bg-muted/40 p-4 text-center transition-all duration-150 ease-in hover:shadow-[0_4px_14px_rgba(0,0,0,0.08)]"
            >
              <IconUpload size={20} stroke={1.5} />
              <p className="mt-2 text-sm font-medium">Drag and drop image, or click to browse</p>
              <p className="text-xs text-muted-foreground">Max size: 750KB</p>
              {imageName ? (
                <p className="mt-2 inline-flex items-center gap-1 text-xs text-foreground">
                  <IconImageInPicture size={18} stroke={1.5} />
                  {imageName}
                </p>
              ) : null}
            </label>
            <Input
              id="problem-photo"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0] ?? null
                void assignPhoto(file)
              }}
            />
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt="Upload preview"
                width={560}
                height={420}
                unoptimized
                className="mt-2 aspect-[4/3] w-full max-w-56 rounded-md object-cover"
              />
            ) : null}
          </FieldContent>
        </Field>

        {errors.locationText ? <FieldError>{errors.locationText}</FieldError> : null}
        {errors.description ? <FieldError>{errors.description}</FieldError> : null}
        {errors.image ? <FieldError>{errors.image}</FieldError> : null}
        {errors.form ? <FieldError>{errors.form}</FieldError> : null}

        {success ? (
          <p className="rounded-md bg-[hsl(140_60%_40%_/_0.12)] px-3 py-2 text-sm text-[hsl(140_60%_30%)] animate-[fade-in_180ms_ease]">
            {success}
          </p>
        ) : null}

        <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? "Submitting..." : "Submit Problem"}
        </Button>
      </FieldGroup>
    </form>
  )
}
