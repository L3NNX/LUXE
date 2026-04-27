import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clear existing data (safe for dev)
  await prisma.productImage.deleteMany()
  await prisma.productVariant.deleteMany()
  await prisma.product.deleteMany()

  // PRODUCT 1
  const shirt = await prisma.product.create({
    data: {
      name: "Classic Oxford Shirt",
      brand: "Brooks Brothers",
      category: "uppers",
      subCategory: "shirts",
      description: "Premium cotton oxford shirt sourced from Europe.",
      variants: {
        create: [
          {
            size: "M",
            color: "White",
            price: 2499,
            originalPrice: 4999,
            stock: 10
          },
          {
            size: "L",
            color: "White",
            price: 2499,
            originalPrice: 4999,
            stock: 8
          }
        ]
      },
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
            isPrimary: true
          }
        ]
      }
    }
  })

  // PRODUCT 2
  await prisma.product.create({
    data: {
      name: "Slim Fit Polo",
      brand: "Lacoste",
      category: "uppers",
      subCategory: "polo",
      description: "Slim fit stretch polo shirt.",
      variants: {
        create: [
          {
            size: "M",
            color: "Navy",
            price: 1999,
            originalPrice: 3999,
            stock: 15
          },
          {
            size: "L",
            color: "Black",
            price: 1999,
            originalPrice: 3999,
            stock: 12
          }
        ]
      },
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99",
            isPrimary: true
          }
        ]
      }
    }
  })

  // PRODUCT 3
  await prisma.product.create({
    data: {
      name: "Stretch Chinos",
      brand: "Tommy Hilfiger",
      category: "lowers",
      subCategory: "chinos",
      description: "Comfort stretch chinos for everyday wear.",
      variants: {
        create: [
          {
            size: "32",
            color: "Beige",
            price: 2999,
            originalPrice: 5999,
            stock: 7
          },
          {
            size: "34",
            color: "Beige",
            price: 2999,
            originalPrice: 5999,
            stock: 5
          }
        ]
      },
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7",
            isPrimary: true
          }
        ]
      }
    }
  })

  console.log('✅ Seed completed successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })