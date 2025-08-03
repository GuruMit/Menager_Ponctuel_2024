import type { Announcement, UserProfile } from "@/app/lib/types/annoncements"

const mockProfiles: UserProfile[] = [
  {
    id: "client-1",
    name: "Marie Dubois",
    avatar: "/placeholder.svg?height=32&width=32",
    rating: 4.8,
    isVerified: true,
    type: "individual",
  },
  {
    id: "client-2",
    name: "Jean Martin",
    avatar: "/placeholder.svg?height=32&width=32",
    rating: 4.9,
    isVerified: true,
    type: "company",
  },
  {
    id: "client-3",
    name: "Sophie Laurent",
    avatar: "/placeholder.svg?height=32&width=32",
    rating: 4.7,
    isVerified: false,
    type: "company",
  },
  {
    id: "client-4",
    name: "Pierre Moreau",
    avatar: "/placeholder.svg?height=32&width=32",
    rating: 4.6,
    isVerified: true,
    type: "company",
  },
  {
    id: "client-5",
    name: "Claire Bernard",
    avatar: "/placeholder.svg?height=32&width=32",
    rating: 4.9,
    isVerified: true,
    type: "individual",
  },
   {
    id: "client-6",
    name: "Claire Bernard",
    avatar: "/placeholder.svg?height=32&width=32",
    rating: 4.9,
    isVerified: false,
    type: "company",
  },
]

export const mockAnnouncements: Announcement[] = [
  {
    id: "1",
    title: " Ménage Complet Appartement",
    description:
      "Bonjour, nous recherchons un professionnel du ménage pour une mission spéciale. Il s'agit d'un nettoyage complet d'un appartement de 100m² avant un événement important, avec un délai de réalisation sous 48 heures.",
    category: "nettoyage",
    location: {
      city: "Nkolguet",
      district: "Centre-ville",
    },
    budget: {
      min: 25000,
      max: 25000,
      currency: "XAF",
      type: "fixed",
    },
    urgency: "urgent",
    status: "active",
    clientId: "client-1",
    applicants: {
      count: 12,
      // profiles: [
      //   mockProfiles[0], 
      //   ...mockProfiles.slice(0, 4) 
      // ],
      profiles: mockProfiles,
    },
    views: 45,
    createdAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    updatedAt: new Date(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
  },
  {
    id: "2",
    title: "Garde D'enfants Ponctuelle",
    description:
      "Famille recherche une baby-sitter expérimentée pour garder deux enfants (3 et 6 ans) ce samedi de 19h à minuit. La garde se fera à notre domicile dans le 7e arrondissement.",
    category: "baby-sitting",
    location: {
      city: "Mbeli",
      district: "7e arrondissement",
    },
    budget: {
      min: 30000,
      max: 30000,
      currency: "XAF",
      type: "fixed",
    },
    urgency: "normal",
    status: "active",
    clientId: "client-2",
    applicants: {
      count: 8,
      // profiles: [
      //   mockProfiles[1], 
      //   ...mockProfiles.slice(1, 5) 
      // ],
      profiles: mockProfiles,
    },
    views: 167,
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    updatedAt: new Date(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "3",
    title: "Travaux De Menuiserie",
    description:
      "Nous sommes à la recherche d'un menuisier qualifié pour un projet de rénovation dans un appartement haussmannien du 16e arrondissement. Le travail comprend la restauration de boiseries anciennes et la création de placards sur mesure...",
    category: "menuiserie",
    location: {
      city: "Akon",
      district: "16e arrondissement",
    },
    budget: {
      min: 50000,
      max: 100000,
      currency: "XAF",
      type: "negotiable",
    },
    urgency: "premium",
    status: "active",
    clientId: "client-3",
    applicants: {
      count: 115,
      profiles: mockProfiles,
    },
    views: 89,
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    updatedAt: new Date(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "4",
    title: "Garde D'enfants Ponctuelle",
    description:
      "Famille recherche une baby-sitter expérimentée pour garder deux enfants (3 et 6 ans) ce samedi de 19h à minuit. La garde se fera à notre domicile dans le 7e arrondissement.",
    category: "baby-sitting",
    location: {
      city: "Mbeli",
      district: "7e arrondissement",
    },
    budget: {
      min: 30000,
      max: 30000,
      currency: "XAF",
      type: "fixed",
    },
    urgency: "normal",
    status: "active",
    clientId: "client-4",
    applicants: {
      count: 6,
      profiles: mockProfiles,
    },
    views: 167,
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    updatedAt: new Date(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "5",
    title: "Garde D'enfants Ponctuelle",
    description:
      "Famille recherche une baby-sitter expérimentée pour garder deux enfants (3 et 6 ans) ce samedi de 19h à minuit. La garde se fera à notre domicile dans le 7e arrondissement.",
    category: "baby-sitting",
    location: {
      city: "Mbeli",
      district: "7e arrondissement",
    },
    budget: {
      min: 30000,
      max: 30000,
      currency: "XAF",
      type: "fixed",
    },
    urgency: "normal",
    status: "active",
    clientId: "client-5",
    applicants: {
      count: 4,
      profiles: mockProfiles,
    },
    views: 167,
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    updatedAt: new Date(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "6",
    title: "Garde D'enfants Ponctuelle",
    description:
      "Famille recherche une baby-sitter expérimentée pour garder deux enfants (3 et 6 ans) ce samedi de 19h à minuit. La garde se fera à notre domicile dans le 7e arrondissement.",
    category: "baby-sitting",
    location: {
      city: "Mbeli",
      district: "7e arrondissement",
    },
    budget: {
      min: 30000,
      max: 30000,
      currency: "XAF",
      type: "fixed",
    },
    urgency: "normal",
    status: "active",
    clientId: "client-6",
    applicants: {
      count: 9,
      profiles: mockProfiles,
    },
    views: 167,
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    updatedAt: new Date(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
]
