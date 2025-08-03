import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

interface AnnouncementsSkeletonProps {
  readonly count: number
}

export function AnnouncementsSkeleton({ count }: AnnouncementsSkeletonProps) {
  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="border-neutral-200">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-5 w-12" />
                </div>
                <Skeleton className="h-6 w-3/4 mb-2" />
                <div className="flex items-center gap-4">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
              <div className="text-right">
                <Skeleton className="h-5 w-16 mb-2" />
                <Skeleton className="h-3 w-12" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2 mb-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-1">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="w-6 h-6 rounded-full" />
                  ))}
                </div>
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-3 w-24" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
