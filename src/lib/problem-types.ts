export type ProblemStatus = "Pending" | "In Progress" | "Solved"

export interface ProblemRecord {
  id: string
  title: string
  name?: string
  locationText: string
  latitude: number
  longitude: number
  description: string
  imageUrl?: string
  status: ProblemStatus
  createdAt: string
  updatedAt: string
}

export interface ProblemCreatePayload {
  title?: string
  name?: string
  locationText: string
  latitude?: number
  longitude?: number
  description: string
  imageUrl?: string
}

export interface ProblemPatchPayload {
  title?: string
  name?: string
  locationText?: string
  latitude?: number
  longitude?: number
  description?: string
  imageUrl?: string
  status?: ProblemStatus
}

export interface AdminCredentials {
  email: string
  password: string
}
