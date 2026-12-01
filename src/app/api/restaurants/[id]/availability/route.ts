import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

type Params = { params: Promise<{ id: string }> }

// POST /api/restaurants/[id]/availability
// Body: { updates: Array<{ itemId: string; isAvailable: boolean; isSoldOut?: boolean }> }
export async function POST(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const restaurant = await prisma.restaurant.findUnique({ where: { id } })
    if (!restaurant) return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 })

    const userId = (session.user as any).id
    const role = (session.user as any).role
    if (restaurant.ownerId !== userId && role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await req.json()
    const { updates } = body

    if (!Array.isArray(updates) || updates.length === 0) {
      return NextResponse.json({ error: 'updates array is required' }, { status: 400 })
    }

    const now = new Date()

    // Batch update all items
    await Promise.all(
      updates.map(({ itemId, isAvailable, isSoldOut }: { itemId: string; isAvailable: boolean; isSoldOut?: boolean }) =>
        prisma.menuItem.updateMany({
          where: { id: itemId, restaurantId: id },
          data: {
            isAvailable: Boolean(isAvailable),
            ...(isSoldOut !== undefined && { isSoldOut: Boolean(isSoldOut) }),
            lastUpdatedAt: now,
          },
        })
      )
    )

    // Log the availability update
    await prisma.availabilityLog.create({
      data: {
        restaurantId: id,
        updatedByOwnerId: userId,
        updatedAt: now,
      },
    })

    return NextResponse.json({ success: true, lastUpdatedAt: now.toISOString() })
  } catch (err) {
    console.error('[POST /api/restaurants/[id]/availability]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
