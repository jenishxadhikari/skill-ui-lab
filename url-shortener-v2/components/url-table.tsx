"use client"

import * as React from "react"
import {
  TrashIcon,
  CursorClickIcon,
  CalendarIcon,
  ArrowSquareOutIcon,
} from "@phosphor-icons/react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CopyButton } from "@/components/copy-button"
import { DeleteUrlDialog } from "@/components/delete-url-dialog"
import type { ShortenedUrl } from "@/lib/url-store"

interface UrlTableProps {
  urls: ShortenedUrl[]
  onDelete: (id: string) => void
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date)
}

function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (minutes < 1) return "just now"
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return formatDate(date)
}

export function UrlTable({ urls, onDelete }: UrlTableProps) {
  const [deleteId, setDeleteId] = React.useState<string | null>(null)
  const urlToDelete = urls.find((u) => u.id === deleteId)

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-muted-foreground text-[10px] uppercase tracking-[0.15em]">
              Short URL
            </TableHead>
            <TableHead className="text-muted-foreground text-[10px] uppercase tracking-[0.15em]">
              Original
            </TableHead>
            <TableHead className="text-muted-foreground text-center text-[10px] uppercase tracking-[0.15em]">
              Clicks
            </TableHead>
            <TableHead className="text-muted-foreground text-[10px] uppercase tracking-[0.15em]">
              Created
            </TableHead>
            <TableHead className="text-muted-foreground text-right text-[10px] uppercase tracking-[0.15em]">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {urls.map((url, i) => (
            <TableRow
              key={url.id}
              className="animate-fade-up group border-l-2 border-l-transparent transition-all hover:border-l-primary"
              style={{ animationDelay: `${i * 50}ms`, opacity: 0 }}
            >
              {/* Short URL */}
              <TableCell>
                <div className="flex items-center gap-1.5">
                  <a
                    href={url.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary group/link flex items-center gap-1 text-xs font-medium hover:underline"
                  >
                    /{url.shortCode}
                    <ArrowSquareOutIcon className="size-3 opacity-0 transition-opacity group-hover/link:opacity-100" />
                  </a>
                  <CopyButton value={url.shortUrl} size="icon-xs" />
                </div>
              </TableCell>

              {/* Original URL */}
              <TableCell>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <span className="text-muted-foreground block max-w-50 truncate text-xs" />
                    }
                  >
                    {url.originalUrl}
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-xs break-all">
                    {url.originalUrl}
                  </TooltipContent>
                </Tooltip>
              </TableCell>

              {/* Clicks */}
              <TableCell className="text-center">
                <Badge variant="secondary" className="gap-1 tabular-nums">
                  <CursorClickIcon className="size-3" />
                  {url.clicks.toLocaleString()}
                </Badge>
              </TableCell>

              {/* Created */}
              <TableCell>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <span className="text-muted-foreground flex items-center gap-1 text-xs" />
                    }
                  >
                    <CalendarIcon className="size-3" />
                    {formatRelativeTime(url.createdAt)}
                  </TooltipTrigger>
                  <TooltipContent>{formatDate(url.createdAt)}</TooltipContent>
                </Tooltip>
              </TableCell>

              {/* Actions */}
              <TableCell className="text-right">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => setDeleteId(url.id)}
                        className="text-muted-foreground hover:text-destructive opacity-0 transition-all group-hover:opacity-100"
                      />
                    }
                  >
                    <TrashIcon className="size-3.5" />
                  </TooltipTrigger>
                  <TooltipContent>Delete</TooltipContent>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <DeleteUrlDialog
        open={!!deleteId}
        onOpenChange={(open: boolean) => {
          if (!open) setDeleteId(null)
        }}
        url={urlToDelete ?? null}
        onConfirm={() => {
          if (deleteId) {
            onDelete(deleteId)
            setDeleteId(null)
          }
        }}
      />
    </>
  )
}
