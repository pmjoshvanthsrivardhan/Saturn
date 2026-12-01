import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { MenuPageClient } from './MenuPageClient'

interface PageProps {
  params: { slug: string }
}

export default async function RestaurantMenuPage({ params }: PageProps) {
  const restaurant = await prisma.restaurant.findUnique({
    where: { slug: params.slug },
    include: {
      menuCategories: {
        orderBy: { sortOrder: 'asc' },
        include: {
          menuItems: { orderBy: { createdAt: 'asc' } },
        },
      },
    },
  })

  if (!restaurant) notFound()

  // Last availability update from logs
  const lastLog = await prisma.availabilityLog.findFirst({
    where: { restaurantId: restaurant.id },
    orderBy: { updatedAt: 'desc' },
  })

  return (
    <MenuPageClient
      restaurant={restaurant as any}
      lastUpdatedAt={lastLog?.updatedAt?.toISOString() ?? null}
    />
  )
}
