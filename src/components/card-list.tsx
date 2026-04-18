import type { ReactNode } from "react"

import { Card } from "@/components/ui/card"

interface CardListProps {
  loading: boolean
  skeletonCount?: number
  emptyLabel?: string
  children: ReactNode
}

export function CardList({
  loading,
  skeletonCount = 3,
  emptyLabel = "No items available.",
  children,
}: CardListProps) {
  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <Card
            key={`skeleton-${index}`}
            className="rounded-xl border border-[hsl(210_20%_90%_/_0.8)] p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
          >
            <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
            <div className="h-24 animate-pulse rounded-md bg-muted" />
          </Card>
        ))}
      </div>
    )
  }

  const hasChildren = Array.isArray(children) ? children.length > 0 : Boolean(children)
  if (!hasChildren) {
    return (
      <Card className="rounded-xl border border-dashed border-[hsl(210_20%_90%_/_0.8)] p-8 text-center">
        <p className="text-sm text-muted-foreground">{emptyLabel}</p>
      </Card>
    )
  }

  return <div className="flex flex-col gap-4">{children}</div>
}
