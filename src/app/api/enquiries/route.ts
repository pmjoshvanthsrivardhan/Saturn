import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession()
  if (!session?.user || (session.user as any).role !== 'SUPER_ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  const enquiries = await prisma.enquiry.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
  })
  return NextResponse.json(enquiries)
}

export async function POST(req: NextRequest) {
  const data = await req.json()
  const { fullName, email, phone, businessName, industry, serviceType, description } = data

  if (!fullName || !email || !serviceType) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const enquiry = await prisma.enquiry.create({
    data: {
      fullName,
      email,
      phone: phone || null,
      businessName: businessName || null,
      industry: industry || null,
      serviceType,
      description: description || null,
    },
  })
  return NextResponse.json(enquiry, { status: 201 })
}
