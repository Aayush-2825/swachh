"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

interface AuthPanelProps {
  onLogin: (email: string, password: string, remember: boolean) => Promise<{ ok: boolean; message?: string }>
}

export function AuthPanel({ onLogin }: AuthPanelProps) {
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [remember, setRemember] = React.useState(true)
  const [error, setError] = React.useState("")
  const [busy, setBusy] = React.useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    if (!email.trim() || !password) {
      setError("Email and password are required.")
      return
    }

    setBusy(true)
    const result = await onLogin(email, password, remember)
    setBusy(false)

    if (!result.ok) {
      setError(result.message ?? "Unable to login")
      return
    }

    setPassword("")
  }

  return (
    <form onSubmit={submit} className="rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-6 shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="admin-email">Email</FieldLabel>
          <FieldContent>
            <Input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@mail.com"
            />
          </FieldContent>
        </Field>

        <Field>
          <FieldLabel htmlFor="admin-password">Password</FieldLabel>
          <FieldContent>
            <Input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
            />
            <FieldDescription>Demo password: 1234</FieldDescription>
          </FieldContent>
        </Field>

        <label className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            className="size-4 rounded border border-input"
          />
          Remember me
        </label>

        {error ? <FieldError>{error}</FieldError> : null}

        <Button type="submit" disabled={busy}>
          {busy ? "Signing in..." : "Login"}
        </Button>
      </FieldGroup>
    </form>
  )
}
