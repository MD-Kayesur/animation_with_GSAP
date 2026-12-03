export type ProductCategory = 'Necklace' | 'Kaner Dul' | 'Clothing' | 'Accessories'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  price: number
  image: string
  badge?: string
  rating: string
  description: string
  stock: number
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'gold-pearl-necklace',
    name: '22k Gold Pearl Pendant Necklace',
    category: 'Necklace',
    price: 185,
    image: '/products/necklace.jpg',
    badge: 'Best Seller',
    rating: '4.9',
    description:
      'Fine 22k gold link chain featuring a luminous freshwater pearl drop pendant.',
    stock: 12,
  },
  {
    id: 'royal-kaner-dul',
    name: 'Royal Pearl Jhumka (Kaner Dul)',
    category: 'Kaner Dul',
    price: 145,
    image: '/products/kaner-dul.jpg',
    badge: 'Trending',
    rating: '5.0',
    description:
      'Handcrafted filigree gold jhumka kaner dul finished with tiered pearl fringes.',
    stock: 10,
  },
  {
    id: 'plum-zari-saree',
    name: 'Plum & Gold Zari Silk Saree',
    category: 'Clothing',
    price: 260,
    image: '/products/silk-saree.jpg',
    badge: 'Heritage',
    rating: '4.9',
    description:
      'Deep plum mulberry silk saree woven with intricate paisley gold zari border.',
    stock: 8,
  },
  {
    id: 'heritage-choker',
    name: 'Artisan Gold Leaf Choker',
    category: 'Necklace',
    price: 210,
    image: '/products/choker-necklace.jpg',
    badge: 'Limited',
    rating: '4.8',
    description:
      'Sculpted gold fringe necklace designed for festive layering and evening wear.',
    stock: 6,
  },
  {
    id: 'ruby-gold-jhumka',
    name: 'Ruby Drops Gold Kaner Dul',
    category: 'Kaner Dul',
    price: 165,
    image: '/products/gold-jhumka.jpg',
    rating: '4.8',
    description:
      'Floral ruby-stone stud jhumkas with crimson faceted crystal drops.',
    stock: 14,
  },
  {
    id: 'jamdani-saree',
    name: 'Handloom Jamdani Cotton-Silk',
    category: 'Clothing',
    price: 230,
    image: '/products/silk-dress.jpg',
    badge: 'New Drop',
    rating: '4.9',
    description:
      'Breathable handwoven Jamdani drape crafted with traditional geometric motifs.',
    stock: 9,
  },
  {
    id: 'indigo-linen-skirt',
    name: 'Indigo Pleated Linen Skirt',
    category: 'Clothing',
    price: 98,
    image: '/products/linen-dress.jpg',
    rating: '4.7',
    description:
      'Tailored knife-pleated indigo linen cloth with crisp contrast waistband.',
    stock: 15,
  },
  {
    id: 'olive-leather-tote',
    name: 'Olive Ostrich Leather Tote',
    category: 'Accessories',
    price: 340,
    image: '/products/leather-bag.jpg',
    badge: 'Atelier',
    rating: '4.9',
    description:
      'Structured olive leather handbag with gold turn-lock clasp and shoulder strap.',
    stock: 5,
  },
]
