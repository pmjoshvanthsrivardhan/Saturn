import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

type Params = { params: Promise<{ id: string }> }

// POST /api/restaurants/[id]/categories
export async function POST(req: NextRequest, { params }: Params) {
  const { id } = await params
  const session = await getServerSession()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const restaurant = await prisma.restaurant.findFirst({
    where: { id, ownerId: (session.user as any).id },
  })
  if (!restaurant) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const { name, sortOrder } = await req.json()
  const category = await prisma.menuCategory.create({
    data: { restaurantId: id, name, sortOrder: sortOrder ?? 0 },
  })
  return NextResponse.json(category)
}

export async function DELETE(req: NextRequest, _context: Params) {
  const session = await getServerSession()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { categoryId } = await req.json()
  await prisma.menuCategory.delete({ where: { id: categoryId } })
  return NextResponse.json({ ok: true })
}
