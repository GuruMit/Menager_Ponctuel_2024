export interface ApiResponse<T> {
  readonly data: T
  readonly success: boolean
  readonly message?: string
  readonly errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  readonly pagination: {
    readonly page: number
    readonly limit: number
    readonly total: number
    readonly totalPages: number
  }
}

export interface User {
  readonly id: string
  readonly email: string
  readonly name: string
  readonly role: "client" | "provider" | "admin"
  readonly createdAt: Date
  readonly updatedAt: Date
}

export interface Service {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly category: ServiceCategory
  readonly price: {
    readonly min: number
    readonly max: number
    readonly currency: "XAF"
  }
  readonly providerId: string
  readonly isActive: boolean
  readonly createdAt: Date
}

export interface Testimonial {
  readonly id: string
  readonly userId: string
  readonly userName: string
  readonly content: string
  readonly rating: 1 | 2 | 3 | 4 | 5
  readonly serviceId: string
  readonly isVerified: boolean
  readonly createdAt: Date
}

export type ServiceCategory = "nettoyage" | "pressing" | "deplacement" | "installation" | "peinture" | "tendance"
