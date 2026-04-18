import { ProblemsBoard } from "@/components/problems-board"
import { PageShell } from "@/components/page-shell"

export default function ProblemsPage() {
  return (
    <PageShell
      title="Community Problems"
      metaDescription="Search, filter, and inspect reported civic issues with a cleaner map-first board."
    >
      <ProblemsBoard />
    </PageShell>
  )
}
