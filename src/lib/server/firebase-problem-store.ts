import { db } from "@/lib/firebase"
import type { ProblemRecord, ProblemCreatePayload, ProblemPatchPayload } from "@/lib/problem-types"

const PROBLEMS_COLLECTION = "problems"
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@swachhbharat.in"
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "changeme123"

export async function listProblems(): Promise<ProblemRecord[]> {
  const snapshot = await db.collection(PROBLEMS_COLLECTION).orderBy("createdAt", "desc").get()
  return snapshot.docs.map((doc) => ({
    ...doc.data(),
    id: doc.id,
  })) as ProblemRecord[]
}

export async function getProblemById(id: string): Promise<ProblemRecord | null> {
  const doc = await db.collection(PROBLEMS_COLLECTION).doc(id).get()
  if (!doc.exists) {
    return null
  }
  return {
    ...doc.data(),
    id: doc.id,
  } as ProblemRecord
}

export async function createProblem(
  payload: Omit<ProblemCreatePayload, "imageUrl"> & {
    imageUrl?: string
  }
): Promise<ProblemRecord> {
  const now = new Date().toISOString()
  const normalizedImageUrl = payload.imageUrl?.trim() ? payload.imageUrl : undefined
  const newProblem: ProblemRecord = {
    id: "", // Will be set by Firebase
    title: payload.title || "Unnamed Problem",
    name: payload.name,
    locationText: payload.locationText,
    latitude: payload.latitude || 0,
    longitude: payload.longitude || 0,
    description: payload.description,
    ...(normalizedImageUrl ? { imageUrl: normalizedImageUrl } : {}),
    status: "Pending",
    createdAt: now,
    updatedAt: now,
  }

  const docRef = await db.collection(PROBLEMS_COLLECTION).add(newProblem)
  return {
    ...newProblem,
    id: docRef.id,
  }
}

export async function patchProblem(id: string, payload: ProblemPatchPayload): Promise<ProblemRecord | null> {
  const docRef = db.collection(PROBLEMS_COLLECTION).doc(id)
  const doc = await docRef.get()

  if (!doc.exists) {
    return null
  }

  const updates: Partial<ProblemRecord> = {
    ...payload,
    updatedAt: new Date().toISOString(),
  }

  // Remove undefined fields
  Object.keys(updates).forEach((key) => updates[key as keyof ProblemRecord] === undefined && delete updates[key as keyof ProblemRecord])

  await docRef.update(updates)

  const updated = await docRef.get()
  return {
    ...updated.data(),
    id: updated.id,
  } as ProblemRecord
}

export async function removeProblem(id: string): Promise<boolean> {
  const docRef = db.collection(PROBLEMS_COLLECTION).doc(id)
  const doc = await docRef.get()

  if (!doc.exists) {
    return false
  }

  await docRef.delete()
  return true
}

export function loginAdmin(credentials: { email: string; password: string }): string | null {
  if (credentials.email === ADMIN_EMAIL && credentials.password === ADMIN_PASSWORD) {
    return Buffer.from(`${credentials.email}:${credentials.password}`).toString("base64")
  }
  return null
}

export function isAdminTokenValid(token?: string): boolean {
  if (!token) {
    return false
  }
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8")
    const [email, password] = decoded.split(":")
    return email === ADMIN_EMAIL && password === ADMIN_PASSWORD
  } catch {
    return false
  }
}

export function logoutAdmin(_token?: string): void {
  // Token-based logout - simply clear the cookie on client side
  // No server-side session to clear
}
