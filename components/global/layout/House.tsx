'use client'

import { MotionConfig } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { products, type Product } from '../../../lib/products'
import { useAuth, useWishlist } from '../../../lib/store'
import { BagDrawer, MobileMenuDrawer, SearchDrawer } from '../drawers'
import { ScrollProgress } from '../motion'
import { AnnouncementBar } from './AnnouncementBar'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

type ActiveDrawer = 'Menu' | 'Search' | 'Bag' | null

export function House({
  children,
  overlay = false,
}: {
  children: (add: (item: Product, quantity?: number) => void) => ReactNode
  overlay?: boolean
}) {
  const { user } = useAuth()
  const wishlist = useWishlist()
  const [drawer, setDrawer] = useState<ActiveDrawer>(null)
  const [bag, setBag] = useState<Product[]>([])

  useEffect(() => {
    try {
      const ids: unknown = JSON.parse(
        localStorage.getItem('scentigrade-bag') ?? localStorage.getItem('aurelis-bag') ?? '[]',
      )
      if (Array.isArray(ids)) setBag(ids.flatMap(id => products.filter(p => p.slug === id)))
    } catch {
      /* Storage may be unavailable in private browsing. */
    }
  }, [])

  function saveBag(items: Product[]) {
    setBag(items)
    try {
      localStorage.setItem('scentigrade-bag', JSON.stringify(items.map(i => i.slug)))
    } catch {}
  }

  function addToBag(item: Product, quantity = 1) {
    saveBag([...bag, ...Array<Product>(quantity).fill(item)])
    setDrawer('Bag')
  }

  function closeDrawer() {
    setDrawer(null)
  }

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <AnnouncementBar />

      <div className="page-frame">
        <Navbar
          overlay={overlay}
          menuOpen={drawer === 'Menu'}
          bagCount={bag.length}
          wishlistCount={wishlist.items.length}
          user={user}
          onOpenMenu={() => setDrawer('Menu')}
          onOpenSearch={() => setDrawer('Search')}
          onOpenBag={() => setDrawer('Bag')}
        />
        <main>{children(addToBag)}</main>
      </div>

      <Footer />

      <MobileMenuDrawer
        open={drawer === 'Menu'}
        onClose={closeDrawer}
        wishlistCount={wishlist.items.length}
        user={user}
      />
      <SearchDrawer open={drawer === 'Search'} onClose={closeDrawer} />
      <BagDrawer
        open={drawer === 'Bag'}
        onClose={closeDrawer}
        items={bag}
        onRemoveAt={index => saveBag(bag.filter((_, j) => index !== j))}
        user={user}
      />
    </MotionConfig>
  )
}
