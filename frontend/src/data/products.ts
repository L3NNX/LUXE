export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subCategory: string;
  price: number;
  originalPrice: number;
  discount: number;
  color: string;
  size: string;
  chest?: string;
  images: string[];
  stock: number;
  tags: string[];
  description?: string;
}

// Using placeholder images from picsum with consistent seeds for clothing
export const products: Product[] = [
  {
    id: 'p1',
    name: 'Brooks Brothers | Shirt | Black | XXL',
    brand: 'Brooks Brothers',
    category: 'uppers',
    subCategory: 'shirts',
    price: 2299,
    originalPrice: 18500,
    discount: 88,
    color: 'Black',
    size: 'XXL',
    chest: '48 in',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
      'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=600&q=80',
      'https://images.unsplash.com/photo-1604575408543-0c50bb6a3f1b?w=600&q=80',
    ],
    stock: 1,
    tags: ['shirt', 'formal', 'black'],
    description: 'Premium Brooks Brothers dress shirt sourced from European factory surplus. Meticulously measured and categorized for a precise fit.',
  },
  {
    id: 'p2',
    name: 'Hackett | Shirt | Green | XXL',
    brand: 'Hackett',
    category: 'uppers',
    subCategory: 'shirts',
    price: 2249,
    originalPrice: 22000,
    discount: 90,
    color: 'Green',
    size: 'XXL',
    images: [
      'https://images.unsplash.com/photo-1604575408543-0c50bb6a3f1b?w=600&q=80',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80',
    ],
    stock: 2,
    tags: ['shirt', 'casual', 'green'],
  },
  {
    id: 'p3',
    name: 'Superdry | Shirt | Beige | XXL',
    brand: 'Superdry',
    category: 'uppers',
    subCategory: 'shirts',
    price: 1799,
    originalPrice: 7999,
    discount: 78,
    color: 'Beige',
    size: 'XXL',
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
    ],
    stock: 3,
    tags: ['shirt', 'casual', 'beige'],
  },
  {
    id: 'p4',
    name: 'Zara | Shirt | Sandal | XXL',
    brand: 'Zara',
    category: 'uppers',
    subCategory: 'shirts',
    price: 1599,
    originalPrice: 5200,
    discount: 69,
    color: 'Sandal',
    size: 'XXL',
    images: [
      'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=600&q=80',
    ],
    stock: 2,
    tags: ['shirt', 'casual', 'sandal'],
  },
  {
    id: 'p5',
    name: 'Calvin Klein | Shirt | Blue | XXL',
    brand: 'Calvin Klein',
    category: 'uppers',
    subCategory: 'shirts',
    price: 1849,
    originalPrice: 9800,
    discount: 81,
    color: 'Blue',
    size: 'XXL',
    images: [
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    ],
    stock: 1,
    tags: ['shirt', 'formal', 'blue'],
  },
  {
    id: 'p6',
    name: 'Lacoste | Polo | Navy | L',
    brand: 'Lacoste',
    category: 'uppers',
    subCategory: 'polo',
    price: 2499,
    originalPrice: 12500,
    discount: 80,
    color: 'Navy',
    size: 'L',
    images: [
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
    ],
    stock: 4,
    tags: ['polo', 'casual', 'navy'],
  },
  {
    id: 'p7',
    name: 'Ralph Lauren | Polo | White | M',
    brand: 'Ralph Lauren',
    category: 'uppers',
    subCategory: 'polo',
    price: 2199,
    originalPrice: 11000,
    discount: 80,
    color: 'White',
    size: 'M',
    images: [
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
    ],
    stock: 2,
    tags: ['polo', 'casual', 'white'],
  },
  {
    id: 'p8',
    name: 'Nike | Fitness Tee | Black | L',
    brand: 'Nike',
    category: 'uppers',
    subCategory: 'fitness',
    price: 999,
    originalPrice: 3500,
    discount: 71,
    color: 'Black',
    size: 'L',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
    ],
    stock: 8,
    tags: ['tee', 'fitness', 'black'],
  },
  {
    id: 'p9',
    name: 'Adidas | Round Neck Tee | Grey | XL',
    brand: 'Adidas',
    category: 'uppers',
    subCategory: 'roundneck',
    price: 899,
    originalPrice: 2999,
    discount: 70,
    color: 'Grey',
    size: 'XL',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
    ],
    stock: 6,
    tags: ['tee', 'casual', 'grey'],
  },
  {
    id: 'p10',
    name: 'Off-White | Oversized Tee | Cream | L',
    brand: 'Off-White',
    category: 'uppers',
    subCategory: 'oversized',
    price: 3499,
    originalPrice: 18000,
    discount: 81,
    color: 'Cream',
    size: 'L',
    images: [
      'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=600&q=80',
    ],
    stock: 1,
    tags: ['tee', 'oversized', 'cream'],
  },
  {
    id: 'p11',
    name: 'Calvin Klein | Socks | White | One Size',
    brand: 'Calvin Klein',
    category: 'uppers',
    subCategory: 'socks',
    price: 499,
    originalPrice: 1800,
    discount: 72,
    color: 'White',
    size: 'One Size',
    images: [
      'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&q=80',
    ],
    stock: 15,
    tags: ['socks', 'accessories', 'white'],
  },
  {
    id: 'p12',
    name: 'Tommy Hilfiger | Chinos | Khaki | 32',
    brand: 'Tommy Hilfiger',
    category: 'lowers',
    subCategory: 'chinos',
    price: 2799,
    originalPrice: 8500,
    discount: 67,
    color: 'Khaki',
    size: '32',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    ],
    stock: 3,
    tags: ['chinos', 'formal', 'khaki'],
  },
  {
    id: 'p13',
    name: 'Levi\'s | Jeans | Dark Blue | 34',
    brand: 'Levi\'s',
    category: 'lowers',
    subCategory: 'jeans',
    price: 2199,
    originalPrice: 6500,
    discount: 66,
    color: 'Dark Blue',
    size: '34',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    ],
    stock: 5,
    tags: ['jeans', 'casual', 'blue'],
  },
  {
    id: 'p14',
    name: 'Nike | Track Pants | Black | M',
    brand: 'Nike',
    category: 'lowers',
    subCategory: 'trackpants',
    price: 1599,
    originalPrice: 4500,
    discount: 64,
    color: 'Black',
    size: 'M',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    ],
    stock: 4,
    tags: ['trackpants', 'fitness', 'black'],
  },
  {
    id: 'p15',
    name: 'Armani Exchange | Slim Fit Pants | Black | 32',
    brand: 'Armani Exchange',
    category: 'lowers',
    subCategory: 'chinos',
    price: 3199,
    originalPrice: 14000,
    discount: 77,
    color: 'Black',
    size: '32',
    images: [
      'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&q=80',
    ],
    stock: 2,
    tags: ['pants', 'formal', 'black'],
  },
];

export const categories = [
  { id: 'uppers', label: 'Uppers', description: 'T-Shirts, Shirts, Polos & more' },
  { id: 'lowers', label: 'Lowers', description: 'Jeans, Chinos, Track Pants' },
];

export const subCategories = {
  uppers: ['shirts', 'polo', 'roundneck', 'fitness', 'oversized', 'socks'],
  lowers: ['jeans', 'chinos', 'trackpants'],
};

export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

export const brands = ['Lacoste', 'Armani Exchange', 'Ralph Lauren', 'Calvin Klein', 'Tommy Hilfiger', 'Nike', 'Adidas', 'Zara', 'Superdry'];

export const getProductById = (id: string) => products.find(p => p.id === id);

export const getProductsByCategory = (category: string) =>
  products.filter(p => p.category === category);

export const getProductsBySubCategory = (subCategory: string) =>
  products.filter(p => p.subCategory === subCategory);

export const getRelatedProducts = (product: Product) =>
  products.filter(p => p.id !== product.id && (p.subCategory === product.subCategory || p.brand === product.brand)).slice(0, 4);
