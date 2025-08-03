import { Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { getAnnouncements } from "@/app/api/annoncement"
import { AnnouncementsSkeleton } from "./annoncementSkeleton"
import { AnnouncementCard } from "./annoncementCards"

interface AnnouncementsSectionProps {
  readonly limit?: number
  readonly showHeader?: boolean
}

export async function AnnouncementsSection({ limit = 6, showHeader = true }: AnnouncementsSectionProps) {
  return (
    <section className="py-1bg-neutral-50">
      <div className="container px-40 mx-auto">
        {showHeader && (
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-neutral-900">Les Dernières Annonces</h2>
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Deposer Une Annonce
            </Button>
          </div>
        )}

        <Suspense fallback={<AnnouncementsSkeleton count={limit} />}>
          <AnnouncementsGrid limit={limit} />
        </Suspense>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Consulter Toute Les Annonces
          </Button>
        </div>
      </div>
    </section>
  )
}

async function AnnouncementsGrid({ limit }: { limit: number }) {
  const response = await getAnnouncements({}, 1, limit)

  if (!response.success) {
    throw new Error("Failed to load announcements")
  }

  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
      {response.data.map((announcement) => (
        <AnnouncementCard key={announcement.id} announcement={announcement} />
      ))}
    </div>
  )
}
