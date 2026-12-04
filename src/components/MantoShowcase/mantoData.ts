export interface GarmentItem {
  id: string
  name: string
  price: number
  image: string
  description: string
  sizes: string[]
}

export interface LookbookEntry {
  id: string
  code: string
  title: string
  subtitle: string
  modelImage: string
  garments: [GarmentItem, GarmentItem, GarmentItem]
}

export const GARMENTS: Record<string, GarmentItem> = {
  salernoShirt: {
    id: 'salerno-linen-shirt',
    name: 'Salerno Spread-Collar Shirt',
    price: 165,
    image: '/manto/shirt.jpg',
    description:
      'Tailored 100% cotton spread-collar dress shirt with crisp woven stripes and pearl buttons.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  aureliaWaistcoat: {
    id: 'aurelia-waistcoat',
    name: 'Aurelia Tailored Waistcoat',
    price: 210,
    image: '/manto/waistcoat.jpg',
    description:
      'Single-breasted textured beige waistcoat tailored with welt pockets and horn buttons.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  amalfiTrousers: {
    id: 'amalfi-trousers',
    name: 'Amalfi Pleated Wool Trousers',
    price: 240,
    image: '/manto/trousers.jpg',
    description:
      'Tailored virgin-wool trousers with deep front pleats and clean full-length drape.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  milanoBlazer: {
    id: 'milano-tailored-blazer',
    name: 'Milano Heritage Blazer',
    price: 340,
    image: '/manto/blazer.jpg',
    description:
      'Unstructured notch-lapel tailored cotton blazer with patch pockets and natural drape.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  luccaJacket: {
    id: 'lucca-olive-jacket',
    name: 'Lucca Olive Field Jacket',
    price: 310,
    image: '/manto/olive-jacket.jpg',
    description:
      'Garment-dyed olive cotton-twill utility field jacket with bellows pockets and concealed placket.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  cibelesDress: {
    id: 'cibeles-slip-dress',
    name: 'Cibeles Silk Slip Dress',
    price: 290,
    image: '/manto/slip-dress.jpg',
    description:
      'Bias-cut mulberry silk slip dress in deep burgundy with draped cowl neckline.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  plumSaree: {
    id: 'plum-zari-silk',
    name: 'Atelier Plum Zari Silk Drape',
    price: 260,
    image: '/products/silk-saree.jpg',
    description:
      'Deep plum mulberry silk woven with intricate paisley gold zari motifs.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  indigoSkirt: {
    id: 'indigo-linen-cloth',
    name: 'Indigo Pleated Linen Cloth',
    price: 185,
    image: '/products/linen-dress.jpg',
    description:
      'Knife-pleated indigo linen garment with contrast natural cotton waistband.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
}

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'look-01',
    code: 'LOOK 01',
    title: 'Riviera Neutral Tailoring',
    subtitle: 'Beige waistcoat & cream linen',
    modelImage: '/manto/look-01.jpg',
    garments: [
      GARMENTS.aureliaWaistcoat,
      GARMENTS.salernoShirt,
      GARMENTS.amalfiTrousers,
    ],
  },
  {
    id: 'look-02',
    code: 'LOOK 02',
    title: 'Autumn Camel Atelier',
    subtitle: 'Camel wool coat & dark espresso',
    modelImage: '/manto/look-02.jpg',
    garments: [
      GARMENTS.milanoBlazer,
      GARMENTS.salernoShirt,
      GARMENTS.amalfiTrousers,
    ],
  },
  {
    id: 'look-03',
    code: 'LOOK 03',
    title: 'Weekend Utility Edit',
    subtitle: 'Olive field jacket & wool drape',
    modelImage: '/manto/look-03.jpg',
    garments: [
      GARMENTS.luccaJacket,
      GARMENTS.amalfiTrousers,
      GARMENTS.indigoSkirt,
    ],
  },
]

export const RAIL_GARMENTS: GarmentItem[] = [
  GARMENTS.aureliaWaistcoat,
  GARMENTS.luccaJacket,
  GARMENTS.salernoShirt,
  GARMENTS.milanoBlazer,
  GARMENTS.cibelesDress,
  GARMENTS.amalfiTrousers,
  GARMENTS.plumSaree,
  GARMENTS.indigoSkirt,
]
