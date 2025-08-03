export interface Announcement {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly category: ServiceCategory
  readonly location: {
  readonly city: string
  readonly district?: string
  }
  readonly budget: {
    readonly min: number
    readonly max: number
    readonly currency: "XAF"
    readonly type: "fixed" | "hourly" | "negotiable"
  }
  readonly urgency: "normal" |"urgent" | "premium"
  readonly status: "active" | "closed" | "draft"
  readonly clientId: string
  readonly applicants: {
    readonly count: number
    readonly profiles: UserProfile[]
  }
  readonly views: number
  readonly createdAt: Date
  readonly updatedAt: Date
  readonly expiresAt: Date
}

export interface UserProfile {
  readonly id: string
  readonly name: string
  readonly avatar?: string
  readonly rating: number
  readonly type: "individual" | "company" 
  readonly isVerified: boolean
}

export type ServiceCategory = "nettoyage" | "baby-sitting" | "menuiserie" | "jardinage" | "plomberie" | "electricite"

export interface AnnouncementFilters {
  readonly category?: ServiceCategory
  readonly location?: string
  readonly budgetRange?: {
    readonly min: number
    readonly max: number
  }
  readonly urgency?: Announcement["urgency"]
  readonly sortBy?: "recent" | "budget" | "applicants"
}
