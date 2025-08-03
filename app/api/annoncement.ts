import type { ApiResponse, PaginatedResponse } from "@/app/lib/types"
import type { Announcement, AnnouncementFilters } from "@/app/lib/types/annoncements"
import { mockAnnouncements } from "@/app/lib/data/mockUp_annoncement"


export async function getAnnouncements(
  filters: AnnouncementFilters = {},
  page = 1,
  limit = 10,
): Promise<PaginatedResponse<Announcement>> {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Filter announcements based on filters
    let filteredAnnouncements = mockAnnouncements

    if (filters.category) {
      filteredAnnouncements = filteredAnnouncements.filter((announcement) => announcement.category === filters.category)
    }

    if (filters.location) {
      filteredAnnouncements = filteredAnnouncements.filter((announcement) =>
        announcement.location.city.toLowerCase().includes(filters.location!.toLowerCase()),
      )
    }

    if (filters.urgency) {
      filteredAnnouncements = filteredAnnouncements.filter((announcement) => announcement.urgency === filters.urgency)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedData = filteredAnnouncements.slice(startIndex, endIndex)

    return {
      data: paginatedData,
      success: true,
      pagination: {
        page,
        limit,
        total: filteredAnnouncements.length,
        totalPages: Math.ceil(filteredAnnouncements.length / limit),
      },
    }
  } catch (error) {
    return {
      data: [],
      success: false,
      message: "Failed to load announcements",
      pagination: {
        page: 1,
        limit,
        total: 0,
        totalPages: 0,
      },
    }
  }
}

export async function createAnnouncement(
  data: Omit<Announcement, "id" | "createdAt" | "updatedAt" | "views" | "applicants">,
): Promise<ApiResponse<Announcement>> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const newAnnouncement: Announcement = {
    ...data,
    id: `announcement-${Date.now()}`,
    views: 0,
    applicants: { count: 0, profiles: [] },
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  return {
    data: newAnnouncement,
    success: true,
    message: "Announcement created successfully",
  }
}
