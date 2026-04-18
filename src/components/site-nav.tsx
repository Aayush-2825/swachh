"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { IconHome, IconLayoutDashboard, IconMenu2, IconMap2, IconPencilPlus } from "@tabler/icons-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home", icon: IconHome },
  { href: "/report", label: "Report", icon: IconPencilPlus },
  { href: "/problems", label: "Problems" },
  { href: "/admin", label: "Admin", icon: IconLayoutDashboard },
]

export function SiteNav() {
  const pathname = usePathname()

  return (
    <>
      <nav className="hidden items-center gap-1 lg:flex">
        {links.map((link) => {
          const active = pathname === link.href
          const Icon = link.icon

          return (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                buttonVariants({ variant: active ? "secondary" : "ghost", size: "sm" }),
                "rounded-sm"
              )}
            >
              {Icon ? <Icon size={18} stroke={1.5} data-icon="inline-start" /> : null}
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="flex items-center gap-2 lg:hidden">
        <Button asChild size="sm" className="rounded-sm">
          <Link href="/report">
            <IconMap2 size={18} stroke={1.5} data-icon="inline-start" />
            Report
          </Link>
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon-sm" className="rounded-sm lg:hidden" aria-label="Open menu">
              <IconMenu2 size={20} stroke={1.5} />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[88%] max-w-sm">
            <SheetHeader>
              <SheetTitle>Swachh Bharat Connect</SheetTitle>
              <SheetDescription>
                Navigate quickly and take the next civic action.
              </SheetDescription>
            </SheetHeader>

            <div className="mt-6 flex flex-col gap-2">
              {links.map((link) => (
                <SheetClose asChild key={link.label}>
                  <Link
                    href={link.href}
                    className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "justify-start rounded-sm")}
                  >
                    {link.icon ? <link.icon size={18} stroke={1.5} data-icon="inline-start" /> : null}
                    {link.label}
                  </Link>
                </SheetClose>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}
