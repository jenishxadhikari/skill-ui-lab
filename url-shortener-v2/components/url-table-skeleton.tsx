import { Skeleton } from "@/components/ui/skeleton"

export function UrlTableSkeleton() {
  return (
    <div className="space-y-0">
      {/* Header skeleton */}
      <div className="flex items-center gap-4 border-b px-2 py-3">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-3 w-14" />
        <Skeleton className="h-3 w-16" />
        <Skeleton className="ml-auto h-3 w-12" />
      </div>
      {/* Row skeletons */}
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 border-b px-2 py-3"
          style={{ opacity: 1 - i * 0.15 }}
        >
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-5 w-12" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="ml-auto h-5 w-5" />
        </div>
      ))}
    </div>
  )
}
