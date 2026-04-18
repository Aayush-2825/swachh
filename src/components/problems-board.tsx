"use client"

import * as React from "react"
import { IconMapPin, IconSearch } from "@tabler/icons-react"

import { CardList } from "@/components/card-list"
import { ProblemCard } from "@/components/problem-card"
import { useProblemStore } from "@/components/problem-provider"
import { Button } from "@/components/ui/button"
import { Map, MapControls, MapMarker, MarkerContent } from "@/components/ui/map"
import type { ProblemStatus } from "@/lib/problem-types"

const statuses: Array<ProblemStatus | "All"> = ["All", "Pending", "In Progress", "Solved"]

export function ProblemsBoard() {
  const { problems, loading } = useProblemStore()

  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState<ProblemStatus | "All">("All")
  const [selectedId, setSelectedId] = React.useState<string | null>(null)

  const filtered = React.useMemo(() => {
    return problems.filter((problem) => {
      const matchStatus = status === "All" || problem.status === status
      const q = query.trim().toLowerCase()
      const matchText =
        q.length === 0 ||
        problem.title.toLowerCase().includes(q) ||
        problem.locationText.toLowerCase().includes(q) ||
        problem.description.toLowerCase().includes(q)

      return matchStatus && matchText
    })
  }, [problems, query, status])

  const activeId = React.useMemo(() => {
    if (!filtered.length) {
      return null
    }
    if (selectedId && filtered.some((problem) => problem.id === selectedId)) {
      return selectedId
    }
    return filtered[0].id
  }, [filtered, selectedId])

  const activeProblem = React.useMemo(
    () => filtered.find((problem) => problem.id === activeId) ?? filtered[0] ?? null,
    [filtered, activeId]
  )

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-foreground">
              {filtered.length} report{filtered.length === 1 ? "" : "s"} found
            </p>
            <p className="text-xs text-muted-foreground">Select a card to view complete details</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full sm:max-w-sm">
              <IconSearch
                size={18}
                stroke={1.5}
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title, location, or description"
                className="h-9 w-full rounded-lg border border-input bg-background pl-8 pr-3 text-sm outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-[hsl(210_90%_56%)]"
              />
            </label>

            <div className="flex flex-wrap gap-2">
              {statuses.map((item) => (
                <Button
                  key={item}
                  type="button"
                  variant={status === item ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStatus(item)}
                  className="active:scale-[0.98]"
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <CardList
          loading={loading}
          skeletonCount={4}
          emptyLabel="No reports match your filters right now."
        >
          {filtered.map((problem) => (
            <ProblemCard
              key={problem.id}
              id={problem.id}
              title={problem.title}
              location={problem.locationText}
              time={problem.createdAt}
              status={problem.status}
              image={problem.imageUrl}
              excerpt={problem.description.slice(0, 130)}
              fullDescription={problem.description}
              highlighted={problem.id === activeId}
              onOpen={(id) => setSelectedId(id)}
            />
          ))}
        </CardList>
      </div>

      <aside className="hidden rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] lg:block">
        <h3 className="inline-flex items-center gap-2 text-base font-semibold">
          <IconMapPin size={20} stroke={1.5} />
          Problem Map
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">Click a pin to highlight matching issue.</p>

        <div className="mt-3 aspect-[4/5] overflow-hidden rounded-lg border border-[hsl(210_20%_90%_/_0.8)]">
          {activeProblem ? (
            <Map
              center={[activeProblem.longitude, activeProblem.latitude]}
              zoom={10}
              className="h-full w-full"
            >
              <MapControls showZoom showCompass showFullscreen />
              {filtered.map((problem) => {
                const active = activeId === problem.id
                return (
                  <MapMarker
                    key={problem.id}
                    longitude={problem.longitude}
                    latitude={problem.latitude}
                    onClick={() => setSelectedId(problem.id)}
                  >
                    <MarkerContent>
                      <button
                        type="button"
                        className={[
                          "rounded-full border-2 border-white p-1 shadow-md transition-all duration-150 ease-in",
                          active ? "bg-primary ring-2 ring-primary/30" : "bg-secondary/90",
                        ].join(" ")}
                        title={problem.title}
                      >
                        <IconMapPin size={16} stroke={1.5} className="text-white" />
                      </button>
                    </MarkerContent>
                  </MapMarker>
                )
              })}
            </Map>
          ) : (
            <div className="flex h-full items-center justify-center bg-muted/20 text-sm text-muted-foreground">
              No map points available
            </div>
          )}
        </div>
      </aside>
    </section>
  )
}
