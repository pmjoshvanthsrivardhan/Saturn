import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

type Params = { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params
  const items = await prisma.menuItem.findMany({
    where: { restaurantId: id },
    orderBy: { createdAt: 'asc' },
  })
  return NextResponse.json(items)
}

export async function POST(req: NextRequest, { params }: Params) {
  const { id: restaurantId } = await params
  const session = await getServerSession()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const restaurant = await prisma.restaurant.findFirst({
    where: { id: restaurantId, ownerId: (session.user as any).id },
  })
  if (!restaurant) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const { name, description, price, categoryId, isVeg, isTodaySpecial, image } = await req.json()
  if (!name || price === undefined) return NextResponse.json({ error: 'Name and price required' }, { status: 400 })

  const item = await prisma.menuItem.create({
    data: {
      restaurantId,
      name,
      description: description || null,
      price: Number(price),
      categoryId: categoryId || null,
      isVeg: isVeg ?? false,
      isTodaySpecial: isTodaySpecial ?? false,
      image: image || null,
      lastUpdatedAt: new Date(),
    },
  })
  return NextResponse.json(item, { status: 201 })
}

export async function PUT(req: NextRequest, { params }: Params) {
  const { id: restaurantId } = await params
  const session = await getServerSession()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const restaurant = await prisma.restaurant.findFirst({
    where: { id: restaurantId, ownerId: (session.user as any).id },
  })
  if (!restaurant) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const { id, name, description, price, categoryId, isVeg, isTodaySpecial, image, isAvailable, isSoldOut } = await req.json()
  const item = await prisma.menuItem.update({
    where: { id },
    data: {
      name,
      description,
      price: Number(price),
      categoryId: categoryId || null,
      isVeg,
      isTodaySpecial,
      image,
      isAvailable,
      isSoldOut,
      lastUpdatedAt: new Date(),
    },
  })

  await prisma.availabilityLog.create({
    data: { restaurantId, updatedByOwnerId: (session.user as any).id },
  })

  return NextResponse.json(item)
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const { id: restaurantId } = await params
  const session = await getServerSession()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const restaurant = await prisma.restaurant.findFirst({
    where: { id: restaurantId, ownerId: (session.user as any).id },
  })
  if (!restaurant) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const { id } = await req.json()
  await prisma.menuItem.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
