import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { slugify } from '@/lib/utils'

// GET /api/restaurants - public list (paginated)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '20', 10)
    const skip = (page - 1) * limit

    const [restaurants, total] = await Promise.all([
      prisma.restaurant.findMany({
        skip,
        take: limit,
        select: { id: true, slug: true, name: true, logo: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.restaurant.count(),
    ])

    return NextResponse.json({
      restaurants,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    })
  } catch (err) {
    console.error('[GET /api/restaurants]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/restaurants - create (RESTAURANT_OWNER auth required)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    if ((session.user as any).role !== 'RESTAURANT_OWNER') {
      return NextResponse.json({ error: 'Forbidden: RESTAURANT_OWNER role required' }, { status: 403 })
    }

    const body = await req.json()
    const { name, description, address, phone, email, logo } = body

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json({ error: 'Restaurant name is required' }, { status: 400 })
    }

    // Generate unique slug
    let baseSlug = slugify(name.trim())
    let slug = baseSlug
    let counter = 1
    while (await prisma.restaurant.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter++}`
    }

    const restaurant = await prisma.restaurant.create({
      data: {
        name: name.trim(),
        slug,
        description: description?.trim() || null,
        address: address?.trim() || null,
        phone: phone?.trim() || null,
        email: email?.trim() || null,
        logo: logo?.trim() || null,
        ownerId: (session.user as any).id,
      },
    })

    return NextResponse.json({ restaurant }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/restaurants]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
