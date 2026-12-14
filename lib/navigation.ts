export type NavLinkItem = readonly [label: string, href: string]

export type MegaMenuColumn = {
  readonly title: string
  readonly links: readonly NavLinkItem[]
}

export const megaMenuColumns: readonly MegaMenuColumn[] = [
  {
    title: 'By Collection',
    links: [
      ['All Fragrances', '/collections/all'],
      ['Private Oud', '/collections/private-oud'],
      ['Oriental Collection', '/collections/oriental'],
      ['Floral Collection', '/collections/floral'],
      ['Woody Collection', '/collections/woody'],
      ['New Arrivals', '/collections/new-arrivals'],
      ['Best Sellers', '/collections/best-sellers'],
    ],
  },
  {
    title: 'By Category',
    links: [
      ["Men's Fragrances", '/collections/mens'],
      ["Women's Fragrances", '/collections/womens'],
      ['Unisex Fragrances', '/collections/unisex'],
      ['Gift Sets', '/collections/gift-sets'],
    ],
  },
  {
    title: 'By Type',
    links: [
      ['Extrait de Parfum', '/collections/extrait'],
      ['Concentrated Perfume Oil', '/collections/perfume-oil'],
      ['Body Mist', '/collections/body-mist'],
    ],
  },
]

export const topNavLinks: readonly NavLinkItem[] = [
  ['New Arrivals', '/collections/new-arrivals'],
  ['Best Sellers', '/collections/best-sellers'],
  ['Gift Sets', '/collections/gift-sets'],
  ['Store Locator', '/store-locator'],
  ['Track My Order', '/track-order'],
]

export const exploreFooterLinks: readonly NavLinkItem[] = [
  ["Men's Perfume", '/collections/mens'],
  ["Women's Perfume", '/collections/womens'],
  ['Unisex Perfumes', '/collections/unisex'],
  ['Private Oud', '/collections/private-oud'],
  ['Oriental Collection', '/collections/oriental'],
  ['Floral Collection', '/collections/floral'],
  ['Woody Collection', '/collections/woody'],
  ['Gift Sets', '/collections/gift-sets'],
]

export const knowMoreFooterLinks: readonly NavLinkItem[] = [
  ['About Us', '/about'],
  ['Spot A Fake', '/spot-a-fake'],
  ['Shipping Policy', '/shipping-policy'],
  ['Return Policy', '/return-policy'],
  ['Track My Order', '/track-order'],
  ['Store Locator', '/store-locator'],
  ['Contact Us', '/contact'],
  ['Wishlist', '/wishlist'],
]

export const socialLinks: readonly NavLinkItem[] = [
  ['Facebook', 'https://www.facebook.com'],
  ['Instagram', 'https://www.instagram.com'],
  ['TikTok', 'https://www.tiktok.com'],
  ['YouTube', 'https://www.youtube.com'],
]
