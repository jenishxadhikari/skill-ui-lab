"use client"

import { LinkBreakIcon } from "@phosphor-icons/react"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function DashboardEmptyState() {
  return (
    <Empty className="min-h-80 border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <LinkBreakIcon weight="duotone" className="size-5" />
        </EmptyMedia>
        <EmptyTitle>No links yet</EmptyTitle>
        <EmptyDescription>
          Create your first shortened URL to see it appear here. All your links
          and their analytics will be tracked in this dashboard.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button render={<Link href="/" />} className="gap-1.5">
          Create your first link
        </Button>
      </EmptyContent>
    </Empty>
  )
}
