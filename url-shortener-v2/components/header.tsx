"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LinkIcon, ChartBarIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Shorten", icon: LinkIcon },
  { href: "/dashboard", label: "Dashboard", icon: ChartBarIcon },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="bg-primary flex size-7 items-center justify-center">
            <span className="text-primary-foreground text-xs font-bold">
              S.
            </span>
          </div>
          <span className="text-sm font-bold tracking-tight">
            snip
            <span className="text-primary">.</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon weight={isActive ? "fill" : "regular"} className="size-3.5" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
