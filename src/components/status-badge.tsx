import { IconCheck, IconClockHour4, IconProgress } from "@tabler/icons-react"

import type { ProblemStatus } from "@/lib/problem-types"
import { Badge } from "@/components/ui/badge"

const statusStyles: Record<ProblemStatus, string> = {
  Pending: "border-[hsl(8_85%_60%_/_0.4)] bg-[hsl(8_85%_60%_/_0.1)] text-[hsl(8_85%_45%)]",
  "In Progress": "border-[hsl(210_90%_56%_/_0.35)] bg-[hsl(210_90%_56%_/_0.1)] text-[hsl(210_80%_44%)]",
  Solved: "border-[hsl(140_60%_40%_/_0.35)] bg-[hsl(140_60%_40%_/_0.14)] text-[hsl(140_65%_30%)]",
}

const statusIcons: Record<ProblemStatus, typeof IconClockHour4> = {
  Pending: IconClockHour4,
  "In Progress": IconProgress,
  Solved: IconCheck,
}

export function StatusBadge({ status }: { status: ProblemStatus }) {
  const Icon = statusIcons[status]

  return (
    <Badge variant="outline" className={statusStyles[status]}>
      <Icon size={18} stroke={1.5} data-icon="inline-start" />
      {status}
    </Badge>
  )
}
