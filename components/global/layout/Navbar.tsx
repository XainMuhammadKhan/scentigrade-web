'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, HeartIcon, MenuMark, SearchIcon, UserIcon } from '../ui'
import { MegaMenu } from './MegaMenu'
import { topNavLinks } from '../../../lib/navigation'
import type { UserAccount } from '../../../lib/store'

type NavbarProps = {
  overlay?: boolean
  menuOpen: boolean
  bagCount: number
  wishlistCount: number
  user: UserAccount | null
  onOpenMenu: () => void
  onOpenSearch: () => void
  onOpenBag: () => void
}

export function Navbar({
  overlay = false,
  menuOpen,
  bagCount,
  wishlistCount,
  user,
  onOpenMenu,
  onOpenSearch,
  onOpenBag,
}: NavbarProps) {
  const [shopOpen, setShopOpen] = useState(false)
  const megaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setShopOpen(false)
    }
    function onClickOutside(e: MouseEvent) {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setShopOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  return (
    <header className={overlay ? 'mast overlay' : 'mast'}>
      <button
        type="button"
        className="menu-toggle"
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        aria-label="Open navigation menu"
        onClick={onOpenMenu}
      >
        <MenuMark />
        <span>Menu</span>
      </button>

      <Link className="logo" href="/" aria-label="Scentigrade° home">
        Scentigrade°
      </Link>

      <nav className="desktop-nav" aria-label="Primary navigation">
        <div
          ref={megaRef}
          className={`nav-mega-wrap${shopOpen ? ' is-open' : ''}`}
          onMouseEnter={() => setShopOpen(true)}
          onMouseLeave={() => setShopOpen(false)}
        >
          <button
            type="button"
            className="nav-link nav-shop-trigger"
            aria-expanded={shopOpen}
            onClick={() => setShopOpen(o => !o)}
          >
            Shop <ChevronDown />
          </button>
          <MegaMenu onSelect={() => setShopOpen(false)} />
        </div>

        {topNavLinks.map(([label, href]) => (
          <Link key={label} className="nav-link" href={href}>
            {label}
          </Link>
        ))}
      </nav>

      <div className="mast-tools">
        <button type="button" className="tool-icon-btn" aria-label="Search fragrances" onClick={onOpenSearch}>
          <SearchIcon />
        </button>

        <Link
          className="tool-icon-link"
          href={user ? '/account' : '/login'}
          aria-label={user ? 'My Account' : 'Login or Sign Up'}
          title={user ? `Signed in as ${user.firstName}` : 'Login / Sign Up'}
        >
          <UserIcon />
          {user && <span className="tool-dot" aria-hidden="true" />}
        </Link>

        <Link
          className="tool-icon-link tool-wishlist-link"
          href="/wishlist"
          aria-label={`Wishlist (${wishlistCount})`}
          title="Wishlist"
        >
          <HeartIcon />
          {wishlistCount > 0 && <span className="tool-badge">{wishlistCount}</span>}
        </Link>

        <button type="button" className="bag-trigger" onClick={onOpenBag}>
          Bag ({bagCount})
        </button>
      </div>
    </header>
  )
}
