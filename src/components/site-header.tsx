import Link from "next/link"

import { SiteNav } from "@/components/site-nav"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[hsl(210_20%_90%/0.8)] bg-background/95 backdrop-blur">
      {/* <div className="border-b border-border bg-muted/40">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-1.5 text-[11px] font-medium sm:px-6 lg:px-8">
          <p>भारत सरकार | GOVERNMENT OF INDIA</p>
          <p>Citizen Civic-Issue Reporting Interface</p>
        </div>
      </div> */}

      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex flex-col rounded-sm px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="font-heading text-lg font-semibold leading-tight">Swachh Bharat </span>
          <span className="text-xs text-muted-foreground">Clean India, Green India</span>
        </Link>

        <SiteNav />
      </div>
    </header>
  )
}
