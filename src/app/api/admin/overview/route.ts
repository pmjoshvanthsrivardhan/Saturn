import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession()
  const user = session?.user as { id?: string; role?: string } | undefined

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (user.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const [users, restaurants, enquiries, projects] = await Promise.all([
    prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    }),
    prisma.restaurant.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        owner: { select: { name: true, email: true } },
        _count: { select: { menuItems: true, menuCategories: true } },
      },
    }),
    prisma.enquiry.findMany({
      orderBy: { createdAt: 'desc' },
    }),
    prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    }),
  ])

  return NextResponse.json({
    stats: {
      totalUsers: users.length,
      totalRestaurants: restaurants.length,
      totalEnquiries: enquiries.length,
      totalProjects: projects.length,
    },
    users,
    restaurants,
    enquiries,
    projects,
  })
}

export async function PATCH(req: NextRequest) {
  const session = await getServerSession()
  const user = session?.user as { role?: string } | undefined

  if (!user || user.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { projectId, status } = await req.json()
  if (!projectId || !['PENDING', 'IN_REVIEW', 'IN_PROGRESS', 'COMPLETED'].includes(status)) {
    return NextResponse.json({ error: 'Invalid projectId or status' }, { status: 400 })
  }

  const updated = await prisma.project.update({
    where: { id: projectId },
    data: { status },
  })

  return NextResponse.json({ project: updated })
}
