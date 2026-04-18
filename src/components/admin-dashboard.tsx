"use client"

import * as React from "react"
import { IconEdit, IconLock, IconTrash } from "@tabler/icons-react"

import { AuthPanel } from "@/components/auth-panel"
import { StatusBadge } from "@/components/status-badge"
import { useProblemStore } from "@/components/problem-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { ProblemRecord, ProblemStatus } from "@/lib/problem-types"

const statuses: ProblemStatus[] = ["Pending", "In Progress", "Solved"]

interface DraftState {
  title: string
  name: string
  locationText: string
  description: string
}

export function AdminDashboard() {
  const { isAdmin, loginAdmin, logoutAdmin, problems, loading, updateProblem, deleteProblem } =
    useProblemStore()

  const [editingId, setEditingId] = React.useState<string | null>(null)
  const [draft, setDraft] = React.useState<DraftState | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<ProblemRecord | null>(null)
  const [error, setError] = React.useState("")

  if (!isAdmin) {
    return (
      <section className="mx-auto w-full max-w-lg">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-[hsl(210_90%_56%_/_0.08)] px-3 py-2 text-sm font-semibold text-[hsl(210_80%_44%)]">
          <IconLock size={18} stroke={1.5} />
          Admin Access
        </div>
        <AuthPanel
          onLogin={async (email, password) =>
            loginAdmin({
              email,
              password,
            })
          }
        />
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
        <div>
          <h2 className="text-xl font-bold">Admin Dashboard</h2>
          <p className="text-sm text-muted-foreground">Edit reports, update status, and remove invalid reports.</p>
        </div>
        <Button variant="outline" onClick={() => void logoutAdmin()}>
          Logout
        </Button>
      </div>

      {loading ? <p className="text-sm text-muted-foreground">Loading reports...</p> : null}
      {!loading && !problems.length ? (
        <p className="rounded-xl border border-dashed border-input p-8 text-center text-sm text-muted-foreground">
          No problems to manage yet.
        </p>
      ) : null}

      {problems.map((problem) => {
        const editing = editingId === problem.id

        return (
          <article
            key={problem.id}
            className="rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold">{problem.title}</h3>
                <p className="text-sm text-muted-foreground">{problem.locationText}</p>
              </div>
              <StatusBadge status={problem.status} />
            </div>

            <p className="mt-2 text-sm text-foreground/90">{problem.description}</p>

            <div className="mt-4 grid gap-3 border-t border-[hsl(210_20%_90%_/_0.8)] pt-3 md:grid-cols-[220px_1fr]">
              <div>
                <p className="mb-2 text-sm font-semibold">Status</p>
                <Select
                  value={problem.status}
                  onValueChange={(value) => {
                    void updateProblem(problem.id, { status: value as ProblemStatus })
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-wrap items-end justify-start gap-2 md:justify-end">
                <Button
                  variant="outline"
                  title="Edit report"
                  onClick={() => {
                    setEditingId(problem.id)
                    setDraft({
                      title: problem.title,
                      name: problem.name ?? "",
                      locationText: problem.locationText,
                      description: problem.description,
                    })
                  }}
                >
                  <IconEdit size={18} stroke={1.5} data-icon="inline-start" />
                  Edit
                </Button>

                <Button
                  variant="destructive"
                  title="Delete report"
                  onClick={() => setDeleteTarget(problem)}
                >
                  <IconTrash size={18} stroke={1.5} data-icon="inline-start" />
                  Delete
                </Button>
              </div>
            </div>

            {editing && draft ? (
              <form
                className="mt-4 flex flex-col gap-3 rounded-lg border border-[hsl(210_20%_90%_/_0.8)] bg-muted/25 p-3"
                onSubmit={async (event) => {
                  event.preventDefault()
                  setError("")

                  if (!draft.locationText.trim() || !draft.description.trim()) {
                    setError("Location and description cannot be empty.")
                    return
                  }

                  const result = await updateProblem(problem.id, {
                    title: draft.title,
                    name: draft.name,
                    locationText: draft.locationText,
                    description: draft.description,
                  })

                  if (!result.ok) {
                    setError(result.message ?? "Unable to save changes.")
                    return
                  }

                  setEditingId(null)
                  setDraft(null)
                }}
              >
                <Input
                  value={draft.title}
                  onChange={(event) => setDraft((prev) => (prev ? { ...prev, title: event.target.value } : prev))}
                  placeholder="Title"
                />
                <Input
                  value={draft.name}
                  onChange={(event) => setDraft((prev) => (prev ? { ...prev, name: event.target.value } : prev))}
                  placeholder="Reporter name"
                />
                <Input
                  value={draft.locationText}
                  onChange={(event) =>
                    setDraft((prev) => (prev ? { ...prev, locationText: event.target.value } : prev))
                  }
                  placeholder="Location"
                />
                <Textarea
                  rows={4}
                  value={draft.description}
                  onChange={(event) =>
                    setDraft((prev) => (prev ? { ...prev, description: event.target.value } : prev))
                  }
                  placeholder="Description"
                />
                {error ? <p className="text-sm text-[hsl(8_85%_46%)]">{error}</p> : null}
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setEditingId(null)
                      setDraft(null)
                    }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">Save</Button>
                </div>
              </form>
            ) : null}
          </article>
        )
      })}

      {deleteTarget ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-5 shadow-[0_10px_24px_rgba(0,0,0,0.2)]">
            <h4 className="text-lg font-bold">Delete this problem?</h4>
            <p className="mt-1 text-sm text-muted-foreground">
              This action cannot be undone. The report will be permanently removed.
            </p>
            <div className="mt-4 flex justify-end gap-2 border-t border-[hsl(210_20%_90%_/_0.8)] pt-3">
              <Button variant="outline" onClick={() => setDeleteTarget(null)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={async () => {
                  const result = await deleteProblem(deleteTarget.id)
                  if (!result.ok) {
                    setError(result.message ?? "Unable to delete report")
                  }
                  setDeleteTarget(null)
                }}
              >
                Confirm Delete
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
