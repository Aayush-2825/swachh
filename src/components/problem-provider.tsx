"use client"

import * as React from "react"

import type {
  AdminCredentials,
  ProblemCreatePayload,
  ProblemPatchPayload,
  ProblemRecord,
} from "@/lib/problem-types"

interface ProblemContextValue {
  problems: ProblemRecord[]
  loading: boolean
  isHydrated: boolean
  isAdmin: boolean
  refreshProblems: () => Promise<void>
  addProblem: (payload: ProblemCreatePayload) => Promise<{ ok: boolean; message?: string }>
  updateProblem: (
    id: string,
    patch: ProblemPatchPayload
  ) => Promise<{ ok: boolean; message?: string }>
  deleteProblem: (id: string) => Promise<{ ok: boolean; message?: string }>
  loginAdmin: (credentials: AdminCredentials) => Promise<{ ok: boolean; message?: string }>
  logoutAdmin: () => Promise<void>
}

const ProblemContext = React.createContext<ProblemContextValue | null>(null)
const ADMIN_TOKEN_KEY = "sb-admin-token"

export function ProblemProvider({ children }: { children: React.ReactNode }) {
  const [problems, setProblems] = React.useState<ProblemRecord[]>([])
  const [loading, setLoading] = React.useState(true)
  const [adminToken, setAdminToken] = React.useState<string | null>(() => {
    if (typeof window === "undefined") {
      return null
    }
    return window.localStorage.getItem(ADMIN_TOKEN_KEY)
  })
  const [isAdmin, setIsAdmin] = React.useState(() => {
    if (typeof window === "undefined") {
      return false
    }
    return Boolean(window.localStorage.getItem(ADMIN_TOKEN_KEY))
  })

  const refreshProblems = React.useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/problems", { cache: "no-store" })
      if (!response.ok) {
        return
      }
      const data = (await response.json()) as { problems?: ProblemRecord[] }
      setProblems(Array.isArray(data.problems) ? data.problems : [])
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refreshProblems()
  }, [refreshProblems])

  const addProblem = React.useCallback(
    async (payload: ProblemCreatePayload) => {
      const response = await fetch("/api/problems", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null
        return { ok: false, message: data?.message ?? "Unable to submit report." }
      }

      const data = (await response.json()) as { problem: ProblemRecord }
      setProblems((prev) => [data.problem, ...prev])
      return { ok: true }
    },
    []
  )

  const updateProblem = React.useCallback(
    async (id: string, patch: ProblemPatchPayload) => {
      if (!adminToken) {
        return { ok: false, message: "Unauthorized." }
      }

      const response = await fetch(`/api/problems/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": adminToken,
        },
        body: JSON.stringify(patch),
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null
        return { ok: false, message: data?.message ?? "Unable to update problem." }
      }

      const data = (await response.json()) as { problem: ProblemRecord }
      setProblems((prev) => prev.map((problem) => (problem.id === id ? data.problem : problem)))
      return { ok: true }
    },
    [adminToken]
  )

  const deleteProblem = React.useCallback(
    async (id: string) => {
      if (!adminToken) {
        return { ok: false, message: "Unauthorized." }
      }

      const response = await fetch(`/api/problems/${id}`, {
        method: "DELETE",
        headers: {
          "x-admin-token": adminToken,
        },
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null
        return { ok: false, message: data?.message ?? "Unable to delete problem." }
      }

      setProblems((prev) => prev.filter((problem) => problem.id !== id))
      return { ok: true }
    },
    [adminToken]
  )

  const loginAdmin = React.useCallback(async (credentials: AdminCredentials) => {
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as { message?: string } | null
      return { ok: false, message: data?.message ?? "Unable to login." }
    }

    const data = (await response.json()) as { token: string }
    window.localStorage.setItem(ADMIN_TOKEN_KEY, data.token)
    setAdminToken(data.token)
    setIsAdmin(true)
    return { ok: true }
  }, [])

  const logoutAdmin = React.useCallback(async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    window.localStorage.removeItem(ADMIN_TOKEN_KEY)
    setAdminToken(null)
    setIsAdmin(false)
  }, [])

  const value = React.useMemo<ProblemContextValue>(
    () => ({
      problems,
      loading,
      isHydrated: true,
      isAdmin,
      refreshProblems,
      addProblem,
      updateProblem,
      deleteProblem,
      loginAdmin,
      logoutAdmin,
    }),
    [
      problems,
      loading,
      isAdmin,
      refreshProblems,
      addProblem,
      updateProblem,
      deleteProblem,
      loginAdmin,
      logoutAdmin,
    ]
  )

  return <ProblemContext.Provider value={value}>{children}</ProblemContext.Provider>
}

export function useProblemStore() {
  const context = React.useContext(ProblemContext)
  if (!context) {
    throw new Error("useProblemStore must be used inside ProblemProvider")
  }
  return context
}
