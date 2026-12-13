import { products, type Product } from './products'

export type CollectionMeta = {
  slug: string
  title: string
  kicker: string
  description: string
  filter: (p: Product) => boolean
}

export const collections: CollectionMeta[] = [
  {
    slug: 'all',
    title: 'All Fragrances',
    kicker: 'Complete Scentigrade° Catalogue',
    description: 'Explore every extrait de parfum, private oud, and botanical composition crafted in the Scentigrade° atelier.',
    filter: () => true,
  },
  {
    slug: 'new-arrivals',
    title: 'New Arrivals',
    kicker: 'Latest Atelier Releases',
    description: 'Recently bottled editions exploring smoked florals, mineral woods, and rare saffron.',
    filter: p => Boolean(p.isNewArrival),
  },
  {
    slug: 'best-sellers',
    title: 'Best Sellers',
    kicker: 'Most Requested Signatures',
    description: 'The compositions our collectors return to season after season.',
    filter: p => Boolean(p.isBestSeller),
  },
  {
    slug: 'gift-sets',
    title: 'Gift Sets',
    kicker: 'Gifting by Scentigrade°',
    description: 'Ribboned presentation coffrets and signature bottles curated for memorable gifting.',
    filter: p => Boolean(p.isGiftSet),
  },
  {
    slug: 'mens',
    title: "Men's Fragrances",
    kicker: 'Masculine & Unisex Signatures',
    description: 'Bold woody, smoky oud, and leather-spiced extraits designed for lasting trail.',
    filter: p => p.gender === 'Men' || p.gender === 'Unisex',
  },
  {
    slug: 'womens',
    title: "Women's Fragrances",
    kicker: 'Feminine & Unisex Signatures',
    description: 'Radiant floral, cashmere musk, and spiced amber compositions with luminous depth.',
    filter: p => p.gender === 'Women' || p.gender === 'Unisex',
  },
  {
    slug: 'unisex',
    title: 'Unisex Fragrances',
    kicker: 'Shared Compositions',
    description: 'Boundaryless fragrances crafted around raw ingredients rather than conventions.',
    filter: p => p.gender === 'Unisex' || p.family === 'Oud' || p.family === 'Woody',
  },
  {
    slug: 'private-oud',
    title: 'Private Oud',
    kicker: 'Reserve Collection',
    description: 'Deep, aged Cambodian oud tempered with black rose, saffron, and dark leather.',
    filter: p => p.family === 'Oud' || p.slug === 'velvet-ember',
  },
  {
    slug: 'oriental',
    title: 'Oriental Collection',
    kicker: 'Amber & Spice',
    description: 'Warm saffron, benzoin, labdanum, and glowing resins inspired by Arabian perfumery.',
    filter: p => p.family === 'Amber' || p.family === 'Oud',
  },
  {
    slug: 'floral',
    title: 'Floral Collection',
    kicker: 'Luminous Petals',
    description: 'Weightless neroli, white tea, orange blossom, and smoked rose.',
    filter: p => p.family === 'Floral' || p.slug === 'velvet-ember',
  },
  {
    slug: 'woody',
    title: 'Woody Collection',
    kicker: 'Earth & Cedar',
    description: 'Green oakmoss, vetiver, mineral amber, and aged woods.',
    filter: p => p.family === 'Woody' || p.family === 'Oud',
  },
  {
    slug: 'extrait',
    title: 'Extrait de Parfum',
    kicker: 'High Concentration',
    description: 'Our signature 25%+ perfume oil concentration for all-day sillage.',
    filter: p => p.type === 'Extrait de Parfum',
  },
  {
    slug: 'perfume-oil',
    title: 'Concentrated Perfume Oil',
    kicker: 'Pure Attar & Oil Ritual',
    description: 'Alcohol-free skin-close compositions designed for layering beneath your signature spray.',
    filter: p => p.family === 'Oud' || p.family === 'Amber',
  },
  {
    slug: 'body-mist',
    title: 'Body Mist & Hair Veil',
    kicker: 'Lighter Everyday Trail',
    description: 'Airy citrus, white tea, and soft musk editions suited for warm afternoons.',
    filter: p => p.family === 'Floral' || p.family === 'Woody',
  },
]

export function getCollection(slug: string): CollectionMeta {
  return collections.find(c => c.slug === slug) ?? collections[0]
}

export function getCollectionProducts(slug: string): Product[] {
  const meta = getCollection(slug)
  const list = products.filter(meta.filter)
  return list.length ? list : products
}
