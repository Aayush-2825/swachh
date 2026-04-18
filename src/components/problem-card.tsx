"use client"

import * as React from "react"
import Image from "next/image"
import {
  IconChevronDown,
  IconMapPin,
  IconPhoto,
} from "@tabler/icons-react"

import type { ProblemStatus } from "@/lib/problem-types"
import { StatusBadge } from "@/components/status-badge"

export interface ProblemCardProps {
  id: string
  title: string
  location: string
  time: string
  status: ProblemStatus
  image?: string
  excerpt: string
  fullDescription?: string
  highlighted?: boolean
  onOpen: (id: string) => void
}

function formatTime(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function ProblemCard({
  id,
  title,
  location,
  time,
  status,
  image,
  excerpt,
  fullDescription,
  highlighted,
  onOpen,
}: ProblemCardProps) {
  const [expanded, setExpanded] = React.useState(false)

  function openDetails() {
    onOpen(id)
    setExpanded((prev) => !prev)
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={openDetails}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          openDetails()
        }
      }}
      aria-label={`Open details for ${title}`}
      className={[
        "cursor-pointer rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-all duration-150 ease-in",
        "hover:-translate-y-[1px] hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(210_90%_56%)]",
        highlighted ? "ring-2 ring-[hsl(210_90%_56%)]" : "",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-foreground">{title}</h3>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground">
            <IconMapPin size={18} stroke={1.5} />
            {location}
          </p>
          <p className="text-xs text-muted-foreground">{formatTime(time)}</p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[84px_1fr]">
        <div className="overflow-hidden rounded-lg border border-[hsl(210_20%_90%_/_0.8)] bg-muted/40">
          {image ? (
            <Image
              src={image}
              alt={title}
              width={300}
              height={300}
              unoptimized={image.startsWith("data:")}
              className="aspect-square h-full w-full object-cover"
            />
          ) : (
            <div className="flex aspect-square items-center justify-center text-muted-foreground">
              <IconPhoto size={20} stroke={1.5} />
            </div>
          )}
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">{excerpt}</p>
      </div>

      <div className="mt-4 flex items-center justify-end text-sm text-muted-foreground">
        <p className="inline-flex items-center gap-1 text-xs font-medium">
          Details
          <IconChevronDown size={16} stroke={1.5} />
        </p>
      </div>

      {expanded ? (
        <div className="mt-3 rounded-lg border border-[hsl(210_20%_90%_/_0.8)] bg-muted/20 p-3">
          <p className="text-sm leading-relaxed text-foreground/90">{fullDescription ?? excerpt}</p>
        </div>
      ) : null}
    </article>
  )
}
