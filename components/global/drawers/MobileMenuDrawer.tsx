'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Drawer, MenuMark } from '../ui'
import { megaMenuColumns, topNavLinks } from '../../../lib/navigation'
import type { UserAccount } from '../../../lib/store'

type MobileMenuDrawerProps = {
  open: boolean
  onClose: () => void
  wishlistCount: number
  user: UserAccount | null
}

export function MobileMenuDrawer({ open, onClose, wishlistCount, user }: MobileMenuDrawerProps) {
  const [shopOpen, setShopOpen] = useState(false)

  return (
    <Drawer open={open} onClose={onClose} title="Menu" variant="menu" closeIcon={<MenuMark open />}>
      <nav className="menu-links" aria-label="Mobile navigation">
        <div className="mobile-shop-group">
          <button
            type="button"
            className="mobile-accordion-btn"
            aria-expanded={shopOpen}
            onClick={() => setShopOpen(o => !o)}
          >
            <span>Shop</span>
            <span>{shopOpen ? '−' : '+'}</span>
          </button>
          {shopOpen && (
            <div className="mobile-shop-sub">
              {megaMenuColumns.map(col => (
                <div key={col.title} className="mobile-sub-col">
                  <p className="mega-col-title">{col.title}</p>
                  {col.links.map(([label, href]) => (
                    <Link key={label} href={href} onClick={onClose}>
                      {label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {topNavLinks.map(([name, url]) => (
          <Link href={url} key={name} onClick={onClose}>
            {name}
          </Link>
        ))}

        <Link href="/wishlist" onClick={onClose}>
          Wishlist ({wishlistCount})
        </Link>

        <Link href={user ? '/account' : '/login'} onClick={onClose}>
          {user ? `Account (${user.firstName})` : 'Login / Sign Up'}
        </Link>
      </nav>
    </Drawer>
  )
}
