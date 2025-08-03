import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { UserProfile } from "@/app/lib/types/annoncements"
import { cn } from "@/app/lib/utils/utils"

interface AvatarStackProps {
  readonly profiles: UserProfile[]
  readonly maxVisible?: number
  readonly size?: "sm" | "md" | "lg"
  readonly className?: string
}

const sizeClasses = {
  sm: "w-6 h-6 text-xs",
  md: "w-8 h-8 text-sm",
  lg: "w-10 h-10 text-base",
}

export function AvatarStack({ profiles, maxVisible = 5, size = "lg", className }: AvatarStackProps) {
  const visibleProfiles = profiles.slice(0, maxVisible)
  const remainingCount = Math.max(0, profiles.length - maxVisible)

  return (
    <div className={cn("flex -space-x-1", className)}>
      {visibleProfiles.map((profile, index) => (
        <Avatar
          key={profile.id}
          className={cn(
            sizeClasses[size],
            "border-2border-white ring-1 ring-neutral-200 cursor-pointer",
            "hover:z-10 hover:scale-110 transition-transform",
          )}
          style={{ zIndex: visibleProfiles.length - index }}
        >
          <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
          <AvatarFallback className="text-xs">{profile.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
      ))}

      {remainingCount > 0 && (
        <div
          className={cn(
            sizeClasses[size],
            "rounded-full bg-neutral-500 border-2 border-white ring-1 ring-neutral-200 cursor-pointer",
            "flex items-center justify-center text-neutral-600 font-medium",
          )}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  )
}
