"use client"

import { ArrowSquareOutIcon } from "@phosphor-icons/react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CopyButton } from "@/components/copy-button"
import type { ShortenedUrl } from "@/lib/url-store"

interface ShortenedUrlResultProps {
  result: ShortenedUrl
}

export function ShortenedUrlResult({ result }: ShortenedUrlResultProps) {
  return (
    <Card className="animate-scale-in glow-border overflow-hidden">
      <CardContent className="space-y-4">
        {/* Header */}
        <div className="flex items-center gap-2">
          <Badge variant="default" className="text-[10px] uppercase tracking-widest">
            Generated
          </Badge>
          <div className="bg-primary animate-cursor-blink size-1.5" />
        </div>

        {/* Short URL - Primary display */}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-muted-foreground mb-1 text-[10px] uppercase tracking-[0.15em]">
              Short URL
            </p>
            <a
              href={result.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary group flex items-center gap-1.5 text-sm font-semibold transition-colors hover:underline"
            >
              {result.shortUrl}
              <ArrowSquareOutIcon className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          </div>
          <CopyButton value={result.shortUrl} variant="outline" size="sm" label="Copy" />
        </div>

        {/* Original URL */}
        <div className="border-t pt-3">
          <p className="text-muted-foreground mb-1 text-[10px] uppercase tracking-[0.15em]">
            Original
          </p>
          <p className="text-muted-foreground max-w-full truncate text-xs">
            {result.originalUrl}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
