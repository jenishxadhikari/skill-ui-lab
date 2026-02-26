"use client"

import { LinkIcon, CursorClickIcon, ChartLineUpIcon } from "@phosphor-icons/react"
import { Card, CardContent } from "@/components/ui/card"
import type { ShortenedUrl } from "@/lib/url-store"

interface DashboardStatsProps {
  urls: ShortenedUrl[]
}

export function DashboardStats({ urls }: DashboardStatsProps) {
  const totalLinks = urls.length
  const totalClicks = urls.reduce((acc, u) => acc + u.clicks, 0)
  const avgClicks = totalLinks > 0 ? Math.round(totalClicks / totalLinks) : 0

  const stats = [
    {
      label: "Total Links",
      value: totalLinks.toLocaleString(),
      icon: LinkIcon,
      accent: "text-primary",
    },
    {
      label: "Total Clicks",
      value: totalClicks.toLocaleString(),
      icon: CursorClickIcon,
      accent: "text-chart-2",
    },
    {
      label: "Avg. Clicks",
      value: avgClicks.toLocaleString(),
      icon: ChartLineUpIcon,
      accent: "text-chart-4",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map((stat, i) => (
        <Card
          key={stat.label}
          size="sm"
          className="animate-fade-up"
          style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}
        >
          <CardContent className="flex items-center gap-3">
            <div className="bg-muted flex size-9 items-center justify-center">
              <stat.icon weight="duotone" className={`size-4 ${stat.accent}`} />
            </div>
            <div>
              <p className="text-muted-foreground text-[10px] uppercase tracking-[0.15em]">
                {stat.label}
              </p>
              <p className="text-lg font-bold tabular-nums">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
