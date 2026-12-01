import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding SATURN database...')

  // 1. Admin Account: Admin@Saturn.in / SaturnVision
  const adminPasswordHash = await bcrypt.hash('SaturnVision', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@saturn.in' },
    update: {
      name: 'SATURN Admin',
      hashedPassword: adminPasswordHash,
      role: 'SUPER_ADMIN',
    },
    create: {
      email: 'admin@saturn.in',
      name: 'SATURN Admin',
      hashedPassword: adminPasswordHash,
      role: 'SUPER_ADMIN',
    },
  })
  console.log('Admin ready:', admin.email, '(role:', admin.role + ')')

  // 2. Demo Restaurant Owner + Restaurant
  const ownerHash = await bcrypt.hash('SaturnDemo123', 12)
  const demoOwner = await prisma.user.upsert({
    where: { email: 'bistro@saturn.in' },
    update: {},
    create: {
      email: 'bistro@saturn.in',
      name: 'Marco Vance',
      hashedPassword: ownerHash,
      role: 'RESTAURANT_OWNER',
    },
  })

  const existingRestaurant = await prisma.restaurant.findUnique({
    where: { slug: 'saturn-bistro' },
  })

  if (!existingRestaurant) {
    const restaurant = await prisma.restaurant.create({
      data: {
        slug: 'saturn-bistro',
        name: 'SATURN Bistro',
        description: 'Modern fusion dining powered by SATURN digital QR menus.',
        address: '42 Orbit Avenue, Innovation District',
        phone: '+1 (555) 234-5678',
        email: 'bistro@saturn.in',
        ownerId: demoOwner.id,
      },
    })

    const starters = await prisma.menuCategory.create({
      data: { restaurantId: restaurant.id, name: 'Signature Starters', sortOrder: 1 },
    })
    const mains = await prisma.menuCategory.create({
      data: { restaurantId: restaurant.id, name: 'Cosmic Mains', sortOrder: 2 },
    })
    const desserts = await prisma.menuCategory.create({
      data: { restaurantId: restaurant.id, name: 'Desserts & Drinks', sortOrder: 3 },
    })

    await prisma.menuItem.createMany({
      data: [
        {
          restaurantId: restaurant.id,
          categoryId: starters.id,
          name: 'Truffle Arancini',
          description: 'Crispy saffron risotto spheres with black truffle aioli & aged parmesan.',
          price: 380,
          isVeg: true,
          isAvailable: true,
          isTodaySpecial: true,
          isSoldOut: false,
        },
        {
          restaurantId: restaurant.id,
          categoryId: starters.id,
          name: 'Charred Octopus Carpaccio',
          description: 'Citrus olive oil, smoked sea salt, pickled shallots & micro herbs.',
          price: 520,
          isVeg: false,
          isAvailable: true,
          isTodaySpecial: false,
          isSoldOut: false,
        },
        {
          restaurantId: restaurant.id,
          categoryId: mains.id,
          name: 'Wild Mushroom Risotto',
          description: 'Slow-cooked Arborio rice, porcini butter, thyme & crispy sage.',
          price: 640,
          isVeg: true,
          isAvailable: true,
          isTodaySpecial: true,
          isSoldOut: false,
        },
        {
          restaurantId: restaurant.id,
          categoryId: mains.id,
          name: 'Herb-Crusted Sea Bass',
          description: 'Pan-seared fillet with fennel purée and saffron beurre blanc.',
          price: 890,
          isVeg: false,
          isAvailable: false,
          isTodaySpecial: false,
          isSoldOut: true,
        },
        {
          restaurantId: restaurant.id,
          categoryId: desserts.id,
          name: 'Golden Saturn Tiramisu',
          description: 'Espresso-soaked savoiardi, mascarpone cream, edible gold dust.',
          price: 340,
          isVeg: true,
          isAvailable: true,
          isTodaySpecial: true,
          isSoldOut: false,
        },
      ],
    })

    await prisma.availabilityLog.create({
      data: {
        restaurantId: restaurant.id,
        updatedByOwnerId: demoOwner.id,
      },
    })
    console.log('Demo restaurant seeded: /restaurants/saturn-bistro')
  }

  // 3. Seed sample enquiry if none exist
  const enquiryCount = await prisma.enquiry.count()
  if (enquiryCount === 0) {
    await prisma.enquiry.create({
      data: {
        fullName: 'Elena Rostova',
        email: 'elena@novaarchitects.com',
        phone: '+1 415 555 0198',
        businessName: 'Nova Architects Studio',
        industry: 'Corporate Office',
        serviceType: 'business',
        description: 'Looking to move our architecture studio operations online with client portal and appointment booking.',
      },
    })
    await prisma.project.create({
      data: {
        userId: demoOwner.id,
        fullName: 'Marco Vance',
        email: 'bistro@saturn.in',
        businessName: 'SATURN Bistro',
        industry: 'Restaurant & Food',
        serviceType: 'restaurants',
        description: 'Digital QR Menu and daily availability management system.',
        status: 'COMPLETED',
      },
    })
  }

  console.log('SATURN database seed complete!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
