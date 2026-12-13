export type Product = {
  slug: string
  id: string
  name: string
  profile: string[]
  occasions: string[]
  seasons: string[]
  category: string
  gender: 'Men' | 'Women' | 'Unisex'
  type: 'Extrait de Parfum' | 'Concentrated Perfume Oil' | 'Body Mist' | 'All-Over Spray'
  family: 'Amber' | 'Floral' | 'Woody' | 'Oud'
  isBestSeller?: boolean
  isNewArrival?: boolean
  isGiftSet?: boolean
  strapline: string
  description: string
  price: number
  oldPrice?: number
  saleStartsAt?: string
  saleEndsAt?: string
  size: string
  image: string
  tone: string
  top: string[]
  heart: string[]
  base: string[]
}

export const products: Product[] = [
  {
    slug: 'velvet-ember', id: '07', name: 'Velvet Ember', category: 'Oriental Fragrance',
    gender: 'Unisex', type: 'Extrait de Parfum', family: 'Amber', isBestSeller: true, isNewArrival: true, isGiftSet: true,
    profile: ['Warm', 'Spicy', 'Amber'], occasions: ['Evening out', 'Celebration'], seasons: ['Autumn', 'Winter'],
    strapline: 'A slow-burning composition of rose, saffron and oud.',
    description: 'Velvet Ember opens with radiant saffron and pink pepper before revealing smoked rose and orris. As it settles, amber woods, benzoin and soft musk leave a warm, memorable trail.',
    price: 148, oldPrice: 175, size: '50ML', image: '/assets/6d1f8.svg', tone: 'burgundy',
    top: ['Saffron', 'Pink pepper', 'Mandarin'], heart: ['Smoked rose', 'Labdanum', 'Orris'], base: ['Amber woods', 'Benzoin', 'Soft musk'],
  },
  {
    slug: 'neroli-veil', id: '12', name: 'Neroli Veil', category: 'Floral Fragrance',
    gender: 'Women', type: 'Extrait de Parfum', family: 'Floral', isBestSeller: true, isNewArrival: true, isGiftSet: true,
    profile: ['Fresh', 'Citrus', 'Floral'], occasions: ['Everyday', 'Brunch'], seasons: ['Spring', 'Summer'],
    strapline: 'A weightless veil of citrus, tea and warm skin.',
    description: 'Neroli Veil balances sparkling citrus with white tea and orange blossom. Blonde woods and cashmere musk give the fragrance a quiet warmth that stays close to the skin.',
    price: 142, size: '50ML', image: '/assets/4ed20.svg', tone: 'sand',
    top: ['Neroli', 'Bergamot', 'Lemon leaf'], heart: ['White tea', 'Orange blossom', 'Jasmine'], base: ['Blonde woods', 'Cashmere', 'White musk'],
  },
  {
    slug: 'moss-after-rain', id: '19', name: 'Moss After Rain', category: 'Woody Fragrance',
    gender: 'Men', type: 'Extrait de Parfum', family: 'Woody', isNewArrival: true,
    profile: ['Green', 'Earthy', 'Woody'], occasions: ['Everyday', 'Outdoors'], seasons: ['Spring', 'Autumn'],
    strapline: 'Green earth and mineral air after a summer storm.',
    description: 'Crushed fig leaf and rainwater open into a green heart of moss and violet. Vetiver, cedar and mineral amber create a cool, earthy finish.',
    price: 146, size: '50ML', image: '/assets/e3d9a.svg', tone: 'green',
    top: ['Fig leaf', 'Rainwater', 'Petitgrain'], heart: ['Oakmoss', 'Violet', 'Clary sage'], base: ['Vetiver', 'Cedar', 'Mineral amber'],
  },
  {
    slug: 'nocturne-oud', id: '23', name: 'Nocturne Oud', category: 'Private Oud',
    gender: 'Men', type: 'Extrait de Parfum', family: 'Oud', isBestSeller: true, isGiftSet: true,
    profile: ['Smoky', 'Leathery', 'Woody'], occasions: ['Evening out', 'Formal'], seasons: ['Autumn', 'Winter'],
    strapline: 'Oud, leather and dark rose in perfect balance.',
    description: 'An enveloping composition built around aged oud. Black rose and saffron soften its depth while leather, amber and patchouli lend polished warmth.',
    price: 188, oldPrice: 215, size: '60ML', image: '/assets/ad99f.svg', tone: 'black',
    top: ['Saffron', 'Black pepper', 'Plum'], heart: ['Cambodian oud', 'Black rose', 'Leather'], base: ['Amber', 'Patchouli', 'Musk'],
  },
]

export function getProduct(slug: string) {
  return products.find(product => product.slug === slug)
}
