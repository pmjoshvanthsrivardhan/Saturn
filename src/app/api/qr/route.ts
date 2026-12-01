import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/qr?restaurantId=X
// Returns the public QR menu URL for the restaurant.
// Client-side will use qrcode.react to render the QR code from this URL.
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const restaurantId = searchParams.get('restaurantId')

    if (!restaurantId) {
      return NextResponse.json({ error: 'restaurantId query param is required' }, { status: 400 })
    }

    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
      select: { id: true, slug: true, name: true },
    })

    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 })
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const menuUrl = `${appUrl}/restaurants/${restaurant.slug}`

    return NextResponse.json({
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      menuUrl,
    })
  } catch (err) {
    console.error('[GET /api/qr]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
