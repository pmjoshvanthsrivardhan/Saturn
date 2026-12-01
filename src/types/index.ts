// ─── Enums ────────────────────────────────────────────────────────────────────

export type Role =
  | 'SUPER_ADMIN'
  | 'RESTAURANT_OWNER'
  | 'RETAIL_OWNER'
  | 'BUSINESS_CLIENT'
  | 'CUSTOMER'

export type ProjectStatus = 'PENDING' | 'IN_REVIEW' | 'IN_PROGRESS' | 'COMPLETED'

export type AvailabilityStatus = 'AVAILABLE' | 'SOLD_OUT' | 'UNAVAILABLE'

// ─── User ─────────────────────────────────────────────────────────────────────

export interface User {
  id: string
  email: string
  name?: string | null
  hashedPassword?: string | null
  role: Role
  emailVerified?: Date | null
  createdAt: Date
  updatedAt: Date
}

// ─── Restaurant ───────────────────────────────────────────────────────────────

export interface Restaurant {
  id: string
  slug: string
  name: string
  logo?: string | null
  description?: string | null
  address?: string | null
  phone?: string | null
  email?: string | null
  ownerId: string
  createdAt: Date
  updatedAt: Date
  menuCategories?: MenuCategory[]
  menuItems?: MenuItem[]
}

// ─── MenuCategory ─────────────────────────────────────────────────────────────

export interface MenuCategory {
  id: string
  restaurantId: string
  name: string
  sortOrder: number
  createdAt: Date
  menuItems?: MenuItem[]
}

// ─── MenuItem ─────────────────────────────────────────────────────────────────

export interface MenuItem {
  id: string
  restaurantId: string
  categoryId?: string | null
  name: string
  description?: string | null
  price: number | string   // Decimal from Prisma serialises as string
  image?: string | null
  isVeg: boolean
  isAvailable: boolean
  isTodaySpecial: boolean
  isSoldOut: boolean
  lastUpdatedAt: Date
  createdAt: Date
  category?: MenuCategory | null
}

// ─── RetailStore ──────────────────────────────────────────────────────────────

export interface RetailStore {
  id: string
  slug: string
  name: string
  logo?: string | null
  description?: string | null
  address?: string | null
  phone?: string | null
  ownerId: string
  createdAt: Date
  updatedAt: Date
  products?: Product[]
}

// ─── Product ──────────────────────────────────────────────────────────────────

export interface Product {
  id: string
  storeId: string
  categoryName?: string | null
  name: string
  description?: string | null
  price: number | string   // Decimal from Prisma serialises as string
  image?: string | null
  inStock: boolean
  createdAt: Date
  updatedAt: Date
}

// ─── Project ──────────────────────────────────────────────────────────────────

export interface Project {
  id: string
  userId?: string | null
  fullName: string
  email: string
  phone?: string | null
  businessName?: string | null
  industry?: string | null
  serviceType?: string | null
  description?: string | null
  status: ProjectStatus
  createdAt: Date
  updatedAt: Date
}

// ─── Enquiry ──────────────────────────────────────────────────────────────────

export interface Enquiry {
  id: string
  userId?: string | null
  fullName: string
  email: string
  phone?: string | null
  businessName?: string | null
  industry?: string | null
  serviceType?: string | null
  description?: string | null
  createdAt: Date
}

// ─── AI / Chat ────────────────────────────────────────────────────────────────

export type AIMessageRole = 'user' | 'assistant' | 'system'

export interface AIMessage {
  id: string
  role: AIMessageRole
  content: string
  timestamp: Date | string
}

export interface AIConversation {
  id: string
  userId?: string | null
  sessionId: string
  messages: AIMessage[]
  createdAt: Date
  updatedAt: Date
}

// ─── UI / Navigation ──────────────────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  icon?: string
  badge?: string | number
  children?: NavItem[]
}

export interface ServiceCard {
  id: string
  title: string
  description: string
  icon: string
  href: string
  badge?: string
  highlight?: boolean
}

export interface Department {
  id: string
  name: string
  description?: string
  head?: string
  memberCount?: number
  services?: string[]
}
