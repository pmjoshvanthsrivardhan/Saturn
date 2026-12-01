import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

type Params = { params: Promise<{ id: string }> }

// GET /api/restaurants/[id] - public: restaurant + categories + menu items
export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const { id } = await params
    const restaurant = await prisma.restaurant.findUnique({
      where: { id },
      include: {
        menuCategories: {
          orderBy: { sortOrder: 'asc' },
          include: {
            menuItems: { orderBy: { createdAt: 'asc' } },
          },
        },
        menuItems: false,
      },
    })

    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 })
    }

    return NextResponse.json({ restaurant })
  } catch (err) {
    console.error('[GET /api/restaurants/[id]]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PUT /api/restaurants/[id] - owner auth: update restaurant info
export async function PUT(req: NextRequest, { params }: Params) {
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
    const { name, description, address, phone, email, logo } = body

    const updated = await prisma.restaurant.update({
      where: { id },
      data: {
        ...(name && { name: name.trim() }),
        ...(description !== undefined && { description: description?.trim() || null }),
        ...(address !== undefined && { address: address?.trim() || null }),
        ...(phone !== undefined && { phone: phone?.trim() || null }),
        ...(email !== undefined && { email: email?.trim() || null }),
        ...(logo !== undefined && { logo: logo?.trim() || null }),
      },
    })

    return NextResponse.json({ restaurant: updated })
  } catch (err) {
    console.error('[PUT /api/restaurants/[id]]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE /api/restaurants/[id] - owner auth: delete restaurant
export async function DELETE(req: NextRequest, { params }: Params) {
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

    await prisma.restaurant.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[DELETE /api/restaurants/[id]]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
