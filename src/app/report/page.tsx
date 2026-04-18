"use client"

import { PageShell } from "@/components/page-shell"
import { ProblemForm } from "@/components/problem-form"
import { useProblemStore } from "@/components/problem-provider"

export default function ReportPage() {
  const { addProblem } = useProblemStore()

  return (
    <PageShell
      title="Report a Civic Cleanliness Problem"
      metaDescription="Submit location, issue details, and optional photo in a mobile-first form."
    >
      <section className="mx-auto w-full max-w-4xl">
        <ProblemForm onSubmit={addProblem} />
      </section>
    </PageShell>
  )
}
