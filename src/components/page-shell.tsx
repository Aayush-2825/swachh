import type { ReactNode } from "react"

import { SiteHeader } from "@/components/site-header"

interface PageShellProps {
  title: string
  metaDescription: string
  heroContent?: ReactNode
  children: ReactNode
}

export function PageShell({ title, metaDescription, heroContent, children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <section className="rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-5 shadow-[0_2px_8px_rgba(0,0,0,0.08)] sm:p-7">
          <h1 className="text-[clamp(1.375rem,2.8vw,1.75rem)] font-bold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground sm:text-base">{metaDescription}</p>
          {heroContent ? <div className="mt-4">{heroContent}</div> : null}
        </section>
        {children}
      </main>
      <footer className="border-t border-[hsl(210_20%_90%_/_0.8)] bg-white/90">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-4 text-sm text-muted-foreground sm:px-6 lg:px-8">
          <p>Swachh Bharat Civic Issues Portal</p>
          <p>Track sanitation issues transparently and enable quick civic action.</p>
        </div>
      </footer>
    </div>
  )
}
