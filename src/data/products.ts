import type { Category, Product } from '@/types'

const SHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL']
const DRESS_SIZES = ['XS', 'S', 'M', 'L', 'XL']
const SHOE_SIZES = ['UK 3', 'UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8']

export const CATEGORIES: Category[] = ['Shirts', 'Dresses', 'Footwear']

export const PRODUCTS: Product[] = [
  {
    id: 'p01',
    brand: 'Indigo Loom',
    name: 'Blue Gingham Cotton Shirt',
    category: 'Shirts',
    image: '/products/blue-gingham-shirt.webp',
    mrp: 1999,
    price: 1199,
    sizes: SHIRT_SIZES,
  },
  {
    id: 'p02',
    brand: 'Banyan & Co',
    name: 'Red Buffalo Check Flannel Shirt',
    category: 'Shirts',
    image: '/products/buffalo-check-shirt.webp',
    mrp: 2499,
    price: 1749,
    sizes: SHIRT_SIZES,
  },
  {
    id: 'p03',
    brand: 'Saffron Lane',
    name: 'Hibiscus Print Resort Shirt',
    category: 'Shirts',
    image: '/products/hibiscus-resort-shirt.webp',
    mrp: 1799,
    price: 899,
    sizes: SHIRT_SIZES,
  },
  {
    id: 'p04',
    brand: 'Indigo Loom',
    name: 'Teal Madras Check Shirt',
    category: 'Shirts',
    image: '/products/teal-madras-shirt.webp',
    mrp: 1599,
    price: 1279,
    sizes: SHIRT_SIZES,
  },
  {
    id: 'p05',
    brand: 'Mehr',
    name: 'Bubble Print Skater Dress',
    category: 'Dresses',
    image: '/products/bubble-skater-dress.webp',
    mrp: 2299,
    price: 1379,
    sizes: DRESS_SIZES,
  },
  {
    id: 'p06',
    brand: 'Kaaya',
    name: 'Palm Leaf Cold-Shoulder Maxi Dress',
    category: 'Dresses',
    image: '/products/palm-leaf-maxi-dress.webp',
    mrp: 3299,
    price: 2309,
    sizes: DRESS_SIZES,
  },
  {
    id: 'p07',
    brand: 'Kaaya',
    name: 'Sage Button-Front Midi Dress',
    category: 'Dresses',
    image: '/products/sage-button-midi-dress.webp',
    mrp: 2799,
    price: 2239,
    sizes: DRESS_SIZES,
  },
  {
    id: 'p08',
    brand: 'Mehr',
    name: 'Teal Tiered Tie-Waist Mini Dress',
    category: 'Dresses',
    image: '/products/teal-tiered-mini-dress.webp',
    mrp: 2499,
    price: 1624,
    sizes: DRESS_SIZES,
  },
  {
    id: 'p09',
    brand: 'Saffron Lane',
    name: 'Monochrome Tartan Bow Dress',
    category: 'Dresses',
    image: '/products/tartan-bow-dress.webp',
    mrp: 1999,
    price: 1199,
    sizes: DRESS_SIZES,
  },
  {
    id: 'p10',
    brand: 'Ruhani',
    name: 'Midnight Floral Off-Shoulder Gown',
    category: 'Dresses',
    image: '/products/midnight-floral-gown.webp',
    mrp: 6999,
    price: 4899,
    sizes: DRESS_SIZES,
  },
  {
    id: 'p11',
    brand: 'Ruhani',
    name: 'Polka Dot Strapless Bow Dress',
    category: 'Dresses',
    image: '/products/polka-dot-bow-dress.webp',
    mrp: 3499,
    price: 2099,
    sizes: DRESS_SIZES,
  },
  {
    id: 'p12',
    brand: 'Tilla',
    name: 'Rose Gold Metallic Pumps',
    category: 'Footwear',
    image: '/products/rose-gold-pumps.webp',
    mrp: 3999,
    price: 2799,
    sizes: SHOE_SIZES,
  },
  {
    id: 'p13',
    brand: 'Tilla',
    name: 'Noir Patent Pointed Pumps',
    category: 'Footwear',
    image: '/products/noir-patent-pumps.webp',
    mrp: 2999,
    price: 1799,
    sizes: SHOE_SIZES,
  },
  {
    id: 'p14',
    brand: 'Mojri Studio',
    name: 'Cherry Red Glossy Pumps',
    category: 'Footwear',
    image: '/products/cherry-red-pumps.webp',
    mrp: 2599,
    price: 1949,
    sizes: SHOE_SIZES,
  },
]

/**
 * Pretends to fetch the catalogue from an API so the listing page
 * can show a realistic loading state.
 */
export function fetchProducts(): Promise<Product[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(PRODUCTS), 600)
  })
}
