import { seededProblems } from "@/lib/seed-problems"
import type {
  AdminCredentials,
  ProblemCreatePayload,
  ProblemPatchPayload,
  ProblemRecord,
} from "@/lib/problem-types"

const ADMIN_EMAIL = "admin@swachhbharat.in"
const ADMIN_PASSWORD = "CleanIndia123"

let problems: ProblemRecord[] = [...seededProblems]
const activeTokens = new Set<string>()

function generateId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return `problem-${Date.now()}-${Math.floor(Math.random() * 1000)}`
}

function geocodeFromLocation(locationText: string) {
  const lower = locationText.toLowerCase()

  if (lower.includes("new delhi") || lower.includes("rajpath") || lower.includes("connaught")) {
    return { latitude: 28.6139, longitude: 77.209 }
  }
  if (lower.includes("mumbai") || lower.includes("marine")) {
    return { latitude: 19.076, longitude: 72.8777 }
  }
  if (lower.includes("bengaluru") || lower.includes("bangalore")) {
    return { latitude: 12.9716, longitude: 77.5946 }
  }
  if (lower.includes("kolkata")) {
    return { latitude: 22.5726, longitude: 88.3639 }
  }

  return { latitude: 20.5937, longitude: 78.9629 }
}

function toShortTitle(description: string) {
  const clean = description.trim().replace(/\s+/g, " ")
  if (clean.length <= 36) {
    return clean
  }
  return `${clean.slice(0, 33)}...`
}

export function listProblems() {
  return [...problems].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
}

export function getProblemById(id: string) {
  return problems.find((problem) => problem.id === id)
}

export function createProblem(payload: ProblemCreatePayload) {
  const locationText = payload.locationText.trim()
  const description = payload.description.trim()

  const createdAt = new Date().toISOString()
  const coordinates = geocodeFromLocation(locationText)

  const problem: ProblemRecord = {
    id: generateId(),
    title: payload.title?.trim() || toShortTitle(description),
    name: payload.name?.trim() || undefined,
    locationText,
    latitude: payload.latitude ?? coordinates.latitude,
    longitude: payload.longitude ?? coordinates.longitude,
    description,
    imageUrl: payload.imageUrl,
    status: "Pending",
    createdAt,
    updatedAt: createdAt,
  }

  problems = [problem, ...problems]
  return problem
}

export function patchProblem(id: string, patch: ProblemPatchPayload) {
  let updated: ProblemRecord | undefined

  problems = problems.map((problem) => {
    if (problem.id !== id) {
      return problem
    }

    const next: ProblemRecord = {
      ...problem,
      title: patch.title?.trim() || problem.title,
      name: patch.name === undefined ? problem.name : patch.name.trim() || undefined,
      locationText:
        patch.locationText === undefined ? problem.locationText : patch.locationText.trim(),
      description: patch.description === undefined ? problem.description : patch.description.trim(),
      imageUrl: patch.imageUrl === undefined ? problem.imageUrl : patch.imageUrl,
      latitude: patch.latitude ?? problem.latitude,
      longitude: patch.longitude ?? problem.longitude,
      status: patch.status ?? problem.status,
      updatedAt: new Date().toISOString(),
    }

    updated = next
    return next
  })

  return updated
}

export function removeProblem(id: string) {
  const exists = problems.some((problem) => problem.id === id)
  problems = problems.filter((problem) => problem.id !== id)
  return exists
}

export function loginAdmin({ email, password }: AdminCredentials) {
  const valid = email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD
  if (!valid) {
    return null
  }

  const token = `${Date.now()}-${Math.random().toString(36).slice(2)}`
  activeTokens.add(token)
  return token
}

export function logoutAdmin(token: string | undefined) {
  if (!token) {
    return
  }
  activeTokens.delete(token)
}

export function isAdminTokenValid(token: string | undefined) {
  if (!token) {
    return false
  }
  return activeTokens.has(token)
}
