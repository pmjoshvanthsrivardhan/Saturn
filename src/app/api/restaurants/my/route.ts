import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET /api/restaurants/my — return the current owner's restaurant
export async function GET() {
  const session = await getServerSession()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const restaurant = await prisma.restaurant.findFirst({
    where: { ownerId: (session.user as any).id },
    include: {
      menuCategories: { orderBy: { sortOrder: 'asc' } },
      menuItems: { orderBy: { createdAt: 'asc' } },
      availabilityLogs: { orderBy: { updatedAt: 'desc' }, take: 1 },
    },
  })

  if (!restaurant) return NextResponse.json({ restaurant: null })

  return NextResponse.json({
    restaurant: {
      ...restaurant,
      lastAvailabilityUpdate: restaurant.availabilityLogs[0]?.updatedAt ?? null,
    },
    menuItems: restaurant.menuItems,
    categories: restaurant.menuCategories,
  })
}
