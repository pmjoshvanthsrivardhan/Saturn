import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { slugify } from '@/lib/utils'

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z
    .enum(['CUSTOMER', 'RESTAURANT_OWNER', 'RETAIL_OWNER', 'BUSINESS_CLIENT'])
    .optional()
    .default('CUSTOMER'),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const validation = registerSchema.safeParse(body)
    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors
      const firstMessage =
        Object.values(fieldErrors).flat()[0] || 'Please check your input fields.'
      return NextResponse.json(
        { error: firstMessage, details: fieldErrors },
        { status: 400 }
      )
    }

    const { name, email, password, role } = validation.data
    const normalizedEmail = email.toLowerCase()

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 409 }
      )
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: {
        name,
        email: normalizedEmail,
        hashedPassword,
        role,
      },
    })

    // Automatically provision a starter restaurant for Restaurant Owners
    if (role === 'RESTAURANT_OWNER') {
      const baseSlug = slugify(`${name}-kitchen`) || 'my-restaurant'
      let slug = baseSlug
      let counter = 1
      while (await prisma.restaurant.findUnique({ where: { slug } })) {
        slug = `${baseSlug}-${counter++}`
      }
      await prisma.restaurant.create({
        data: {
          name: `${name}'s Restaurant`,
          slug,
          description: 'Welcome to our digital QR menu powered by SATURN.',
          email: normalizedEmail,
          ownerId: user.id,
        },
      })
    }

    // Automatically provision a starter store for Retail Owners
    if (role === 'RETAIL_OWNER') {
      const baseSlug = slugify(`${name}-store`) || 'my-store'
      let slug = baseSlug
      let counter = 1
      while (await prisma.retailStore.findUnique({ where: { slug } })) {
        slug = `${baseSlug}-${counter++}`
      }
      await prisma.retailStore.create({
        data: {
          name: `${name}'s Store`,
          slug,
          description: 'Digital product catalogue powered by SATURN Retail.',
          ownerId: user.id,
        },
      })
    }

    const { hashedPassword: _, ...sanitizedUser } = user

    return NextResponse.json(
      { message: 'Account created successfully', user: sanitizedUser },
      { status: 201 }
    )
  } catch (error) {
    console.error('[REGISTER_ERROR]', error)
    return NextResponse.json(
      { error: 'Internal server error. Please try again.' },
      { status: 500 }
    )
  }
}
