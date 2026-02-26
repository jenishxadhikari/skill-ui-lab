"use client"

import * as React from "react"
import { toast } from "sonner"
import Link from "next/link"
import { PlusIcon } from "@phosphor-icons/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { DashboardStats } from "@/components/dashboard-stats"
import { UrlTable } from "@/components/url-table"
import { UrlTableSkeleton } from "@/components/url-table-skeleton"
import { DashboardEmptyState } from "@/components/dashboard-empty-state"
import {
  getStoredUrls,
  deleteStoredUrl,
  type ShortenedUrl,
} from "@/lib/url-store"

export default function DashboardPage() {
  const [urls, setUrls] = React.useState<ShortenedUrl[]>([])
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setUrls(getStoredUrls())
      setIsLoading(false)
    }, 600)
    return () => clearTimeout(timer)
  }, [])

  const handleDelete = (id: string) => {
    deleteStoredUrl(id)
    setUrls((prev) => prev.filter((u) => u.id !== id))
    toast.success("Link deleted")
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col px-6 py-10 md:py-16">
      {/* Page Header */}
      <div className="animate-fade-up mb-8 flex items-start justify-between">
        <div>
          <div className="text-primary mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em]">
            <div className="bg-primary h-px w-8" />
            Dashboard
          </div>
          <h1
            className="text-2xl font-bold tracking-tight md:text-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your Links
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Manage and track all your shortened URLs.
          </p>
        </div>

        <Button render={<Link href="/" />} className="gap-1.5">
          <PlusIcon weight="bold" className="size-3.5" />
          New Link
        </Button>
      </div>

      {/* Stats */}
      {!isLoading && urls.length > 0 && (
        <div className="mb-8">
          <DashboardStats urls={urls} />
        </div>
      )}

      <Separator className="mb-8" />

      {/* URL List */}
      <Card className="animate-fade-up delay-200" style={{ opacity: 0 }}>
        <CardHeader className="border-b">
          <CardTitle className="flex items-center justify-between">
            <span>All Links</span>
            {!isLoading && urls.length > 0 && (
              <span className="text-muted-foreground text-xs font-normal tabular-nums">
                {urls.length} {urls.length === 1 ? "link" : "links"}
              </span>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <UrlTableSkeleton />
          ) : urls.length === 0 ? (
            <div className="p-6">
              <DashboardEmptyState />
            </div>
          ) : (
            <UrlTable urls={urls} onDelete={handleDelete} />
          )}
        </CardContent>
      </Card>

      {/* Decorative footer line */}
      <div className="pointer-events-none mt-16 select-none opacity-30">
        <div className="flex gap-2 text-[10px] tabular-nums">
          <span className="text-muted-foreground">dashboard</span>
          <div className="bg-border h-px flex-1 self-center" />
          <span className="text-muted-foreground">
            {urls.length} entries
          </span>
        </div>
      </div>
    </div>
  )
}
