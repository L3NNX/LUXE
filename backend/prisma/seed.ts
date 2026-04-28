// prisma/seed.ts

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.address.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();

  // ============ UPPERS - SHIRTS ============

  // Product 1: Brooks Brothers Shirt
  await prisma.product.create({
    data: {
      name: 'Brooks Brothers | Shirt | Black | XXL',
      brand: 'Brooks Brothers',
      category: 'uppers',
      subCategory: 'shirts',
      description: 'Premium Brooks Brothers dress shirt sourced from European factory surplus.',
      variants: {
        create: [
          {
            size: 'XXL',
            color: 'Black',
            price: 229900, // ₹2299
            originalPrice: 1850000, // ₹18500
            stock: 1,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
            isPrimary: true,
          },
          {
            url: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
            isPrimary: false,
          },
        ],
      },
    },
  });

  // Product 2: Hackett Shirt
  await prisma.product.create({
    data: {
      name: 'Hackett | Shirt | Green | XXL',
      brand: 'Hackett',
      category: 'uppers',
      subCategory: 'shirts',
      description: 'Premium Hackett shirt in vibrant green.',
      variants: {
        create: [
          {
            size: 'XXL',
            color: 'Green',
            price: 224900,
            originalPrice: 2200000,
            stock: 2,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1604575408543-0c50bb6a3f1b?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // Product 3: Superdry Shirt
  await prisma.product.create({
    data: {
      name: 'Superdry | Shirt | Beige | XXL',
      brand: 'Superdry',
      category: 'uppers',
      subCategory: 'shirts',
      description: 'Superdry casual shirt in neutral beige.',
      variants: {
        create: [
          {
            size: 'XXL',
            color: 'Beige',
            price: 179900,
            originalPrice: 799900,
            stock: 3,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // Product 4: Zara Shirt
  await prisma.product.create({
    data: {
      name: 'Zara | Shirt | Sandal | XXL',
      brand: 'Zara',
      category: 'uppers',
      subCategory: 'shirts',
      description: 'Zara shirt in warm sandal tone.',
      variants: {
        create: [
          {
            size: 'XXL',
            color: 'Sandal',
            price: 159900,
            originalPrice: 520000,
            stock: 2,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // Product 5: Calvin Klein Shirt
  await prisma.product.create({
  data: {
    name: 'Calvin Klein | Shirt | Blue | XXL',
    brand: 'Calvin Klein',
    category: 'uppers',
    subCategory: 'shirts',
    description: 'Calvin Klein formal shirt in deep blue.',
    variants: {
      create: [
        {
          size: 'XXL',
          color: 'Blue',
          price: 184900,
          originalPrice: 980000,
          stock: 1,
        },
      ],
    },
    images: {
      create: [
        {
          url: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&q=80',
          isPrimary: true,
        },
      ],
    },
  },
});

  // ============ UPPERS - POLO ============

  // Product 6: Lacoste Polo
  await prisma.product.create({
    data: {
      name: 'Lacoste | Polo | Navy | L',
      brand: 'Lacoste',
      category: 'uppers',
      subCategory: 'polo',
      description: 'Classic Lacoste polo shirt in navy.',
      variants: {
        create: [
          {
            size: 'L',
            color: 'Navy',
            price: 249900,
            originalPrice: 1250000,
            stock: 4,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // Product 7: Ralph Lauren Polo
  await prisma.product.create({
    data: {
      name: 'Ralph Lauren | Polo | White | M',
      brand: 'Ralph Lauren',
      category: 'uppers',
      subCategory: 'polo',
      description: 'Ralph Lauren iconic polo in white.',
      variants: {
        create: [
          {
            size: 'M',
            color: 'White',
            price: 219900,
            originalPrice: 1100000,
            stock: 2,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // ============ UPPERS - FITNESS ============

  // Product 8: Nike Fitness Tee
  await prisma.product.create({
    data: {
      name: 'Nike | Fitness Tee | Black | L',
      brand: 'Nike',
      category: 'uppers',
      subCategory: 'fitness',
      description: 'Nike high-performance fitness tee.',
      variants: {
        create: [
          {
            size: 'L',
            color: 'Black',
            price: 99900,
            originalPrice: 350000,
            stock: 8,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // ============ UPPERS - ROUND NECK ============

  // Product 9: Adidas Round Neck Tee
  await prisma.product.create({
    data: {
      name: 'Adidas | Round Neck Tee | Grey | XL',
      brand: 'Adidas',
      category: 'uppers',
      subCategory: 'roundneck',
      description: 'Adidas classic round neck tee in grey.',
      variants: {
        create: [
          {
            size: 'XL',
            color: 'Grey',
            price: 89900,
            originalPrice: 299900,
            stock: 6,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // ============ UPPERS - OVERSIZED ============

  // Product 10: Off-White Oversized Tee
  await prisma.product.create({
    data: {
      name: 'Off-White | Oversized Tee | Cream | L',
      brand: 'Off-White',
      category: 'uppers',
      subCategory: 'oversized',
      description: 'Off-White luxury oversized tee in cream.',
      variants: {
        create: [
          {
            size: 'L',
            color: 'Cream',
            price: 349900,
            originalPrice: 1800000,
            stock: 1,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // ============ UPPERS - SOCKS ============

  // Product 11: Calvin Klein Socks
  await prisma.product.create({
    data: {
      name: 'Calvin Klein | Socks | White | One Size',
      brand: 'Calvin Klein',
      category: 'uppers',
      subCategory: 'socks',
      description: 'Premium Calvin Klein socks.',
      variants: {
        create: [
          {
            size: 'One Size',
            color: 'White',
            price: 49900,
            originalPrice: 180000,
            stock: 15,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // ============ LOWERS - CHINOS ============

  // Product 12: Tommy Hilfiger Chinos
  await prisma.product.create({
    data: {
      name: 'Tommy Hilfiger | Chinos | Khaki | 32',
      brand: 'Tommy Hilfiger',
      category: 'lowers',
      subCategory: 'chinos',
      description: 'Tommy Hilfiger comfort stretch chinos.',
      variants: {
        create: [
          {
            size: '32',
            color: 'Khaki',
            price: 279900,
            originalPrice: 850000,
            stock: 3,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // ============ LOWERS - JEANS ============

  // Product 13: Levi's Jeans
  await prisma.product.create({
    data: {
      name: "Levi's | Jeans | Dark Blue | 34",
      brand: "Levi's",
      category: 'lowers',
      subCategory: 'jeans',
      description: 'Classic Levi\'s denim jeans.',
      variants: {
        create: [
          {
            size: '34',
            color: 'Dark Blue',
            price: 219900,
            originalPrice: 650000,
            stock: 5,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // ============ LOWERS - TRACK PANTS ============

  // Product 14: Nike Track Pants
  await prisma.product.create({
    data: {
      name: 'Nike | Track Pants | Black | M',
      brand: 'Nike',
      category: 'lowers',
      subCategory: 'trackpants',
      description: 'Nike athletic track pants.',
      variants: {
        create: [
          {
            size: 'M',
            color: 'Black',
            price: 159900,
            originalPrice: 450000,
            stock: 4,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  // Product 15: Armani Exchange Pants
  await prisma.product.create({
    data: {
      name: 'Armani Exchange | Slim Fit Pants | Black | 32',
      brand: 'Armani Exchange',
      category: 'lowers',
      subCategory: 'chinos',
      description: 'Armani Exchange slim fit formal pants.',
      variants: {
        create: [
          {
            size: '32',
            color: 'Black',
            price: 319900,
            originalPrice: 1400000,
            stock: 2,
          },
        ],
      },
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&q=80',
            isPrimary: true,
          },
        ],
      },
    },
  });

  console.log('✅ Seed completed successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });