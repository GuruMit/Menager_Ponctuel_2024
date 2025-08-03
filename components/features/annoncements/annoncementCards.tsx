import { Badge } from "@/components/ui/badge";
import { AvatarStack } from "@/components/ui/avatarStack";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import type { Announcement } from "@/app/lib/types/annoncements";
import { Eye, Clock, MapPin, Building2, User } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

interface AnnouncementCardProps {
  readonly announcement: Announcement;
  readonly onApply?: (id: string) => void;
}

export function AnnouncementCard({
  announcement,
  onApply,
}: AnnouncementCardProps) {
  const {
    id,
    title,
    description,
    category,
    location,
    budget,
    urgency,
    applicants,
    views,
    createdAt,
    clientId,
  } = announcement;

  const formatBudget = () => {
    if (budget.type === "fixed") {
      return `${budget.min.toLocaleString()} XAF`;
    }
    return `${budget.min.toLocaleString()} - ${budget.max.toLocaleString()} XAF`;
  };

  const getUrgencyVariant = () => {
    switch (urgency) {
      case "urgent":
        return "urgent";
      case "premium":
        return "premium";
      default:
        return "nouveau";
    }
  };

    // Trouver le profil du client dans les applicants
  const clientProfile = applicants.profiles.find(profile => profile.id === clientId);
  const clientType = clientProfile?.type || "individual"; // Par défaut 'individual' si non trouvé

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 border-neutral-200">
      <CardHeader className="pb-3">
        <div className="flex items-start">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              {urgency !== "normal" && (
                <Badge variant={getUrgencyVariant()}>{urgency}</Badge>
              )}
              <h3 className="font-semibold text-lg text-neutral-900 group-hover:text-primary-600 transition-colors">
                {title}
              </h3>
              <Badge variant="category" className="shrink-0">
                {category}
              </Badge>
            </div>

            <div className="flex items-center gap-4 text-sm text-neutral-600 mt-1">
              <div className="flex items-center gap-2">
                {clientType === "company" ? (
                  <Building2 className="w-4 h-4 text-blue-600" />
                ) : (
                  <User className="w-4 h-4 text-green-600" />
                )}
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{location.city}</span>
                </div>
              </div>
              <span>•</span>
              <span className="font-medium">{formatBudget()}</span>
            </div>
          </div>

          <div className="flex gap-4 justify-center items-center shrink-0">
            <Badge variant="nouveau">Nouveau</Badge>
            <div className="flex items-center gap-1 text-xs text-neutral-500">
              <Clock className="w-3 h-3" />
              <span>
                {formatDistanceToNow(createdAt, {
                  addSuffix: false,
                  locale: fr,
                })}
              </span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">

        <div className="flex">
          
        <p className="text-neutral-700 basis-3/4 text-sm w-fit leading-relaxed mb-4 line-clamp-3">
          {description}
        </p>
          <p></p>
        </div>


        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <AvatarStack profiles={applicants.profiles} maxVisible={4} />
          </div>

          <div className="flex items-center gap-4 text-xs text-neutral-500">
            {views > 0 && (
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                <span>Déjà consultée {views} fois</span>
              </div>
            )}

            {category === "menuiserie" && (
              <div className="flex items-center gap-1 text-emerald-600">
                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                <span>115 menuisiers disponibles</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
