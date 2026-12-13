'use client'

import Link from 'next/link'
import { MotionConfig } from 'framer-motion'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { FragranceSearch } from './FragranceSearch'
import { useCurrentOffers } from '../lib/useCurrentOffers'
import { products, type Product } from '../lib/products'
import { useAuth, useWishlist } from '../lib/store'

type Panel = 'Menu' | 'Search' | 'Bag'

const megaMenuColumns = [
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
] as const

const topNavLinks = [
  ['New Arrivals', '/collections/new-arrivals'],
  ['Best Sellers', '/collections/best-sellers'],
  ['Gift Sets', '/collections/gift-sets'],
  ['Store Locator', '/store-locator'],
  ['Track My Order', '/track-order'],
] as const

const exploreFooterLinks = [
  ["Men's Perfume", '/collections/mens'],
  ["Women's Perfume", '/collections/womens'],
  ['Unisex Perfumes', '/collections/unisex'],
  ['Private Oud', '/collections/private-oud'],
  ['Oriental Collection', '/collections/oriental'],
  ['Floral Collection', '/collections/floral'],
  ['Woody Collection', '/collections/woody'],
  ['Gift Sets', '/collections/gift-sets'],
] as const

const knowMoreFooterLinks = [
  ['About Us', '/about'],
  ['Spot A Fake', '/spot-a-fake'],
  ['Shipping Policy', '/shipping-policy'],
  ['Return Policy', '/return-policy'],
  ['Track My Order', '/track-order'],
  ['Store Locator', '/store-locator'],
  ['Contact Us', '/contact'],
  ['Wishlist', '/wishlist'],
] as const

function MenuMark({ open = false }: { open?: boolean }) {
  return (
    <svg className="menu-mark" aria-hidden="true" viewBox="0 0 30 24" fill="none">
      {open ? <path d="m6 5 15 14M6 19 21 5" /> : <path d="M2 7h16M2 12h25M2 17h17" />}
      <circle cx="24.5" cy="4.5" r="2.6" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <circle cx="8" cy="8" r="5.8" />
      <path d="m12.5 12.5 5 5" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <circle cx="10" cy="6.5" r="3.5" />
      <path d="M3.5 17.5c.8-3.4 3.2-5 6.5-5s5.7 1.6 6.5 5" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M10 16.8s-6.5-4.1-6.5-8.6A3.7 3.7 0 0 1 10 5.6a3.7 3.7 0 0 1 6.5 2.6c0 4.5-6.5 8.6-6.5 8.6Z" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg className="nav-caret" aria-hidden="true" viewBox="0 0 12 12" fill="none">
      <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function House({
  children,
  overlay = false,
}: {
  children: (add: (item: Product, quantity?: number) => void) => ReactNode
  overlay?: boolean
}) {
  const offers = useCurrentOffers()
  const { user } = useAuth()
  const wishlist = useWishlist()
  const messages = [
    'Complimentary delivery on orders over $120',
    ...offers.map(p => p.name + ' — save $' + (p.oldPrice! - p.price)),
    '100% Authentic Extraits · Sealed at the Scentigrade° Atelier',
  ]
  const [panel, setPanel] = useState<Panel | null>(null)
  const [bag, setBag] = useState<Product[]>([])
  const [shopOpen, setShopOpen] = useState(false)
  const [mobileShopOpen, setMobileShopOpen] = useState(false)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterDone, setNewsletterDone] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const megaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try {
      const ids: unknown = JSON.parse(localStorage.getItem('scentigrade-bag') ?? localStorage.getItem('aurelis-bag') ?? '[]')
      if (Array.isArray(ids)) setBag(ids.flatMap(id => products.filter(p => p.slug === id)))
    } catch {
      /* Storage may be unavailable in private browsing. */
    }
  }, [])

  useEffect(() => {
    if (!panel) return
    dialog.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [panel])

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

  function save(items: Product[]) {
    setBag(items)
    try {
      localStorage.setItem('scentigrade-bag', JSON.stringify(items.map(i => i.slug)))
    } catch {}
  }

  function close() {
    dialog.current?.close()
    setPanel(null)
  }

  function handleNewsletter(e: FormEvent) {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    setNewsletterDone(true)
    setNewsletterEmail('')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="notice">
        <div className="notice-window">
          <div className="notice-track">
            {[0, 1].map(copy => (
              <div key={copy} className="notice-group" aria-hidden={copy === 1}>
                {messages.map(message => (
                  <span key={message}>{message}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="page-frame">
        <header className={overlay ? 'mast overlay' : 'mast'}>
          {/* Mobile-only hamburger button */}
          <button
            className="menu-toggle"
            aria-haspopup="dialog"
            aria-expanded={panel === 'Menu'}
            aria-label="Open navigation menu"
            onClick={() => setPanel('Menu')}
          >
            <MenuMark />
            <span>Menu</span>
          </button>

          {/* Brand Logo */}
          <Link className="logo" href="/" aria-label="Scentigrade° home">
            Scentigrade°
          </Link>

          {/* Desktop-only inline navigation (mirrors lattafapakistan.com) */}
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
              <div className="mega-menu" role="region" aria-label="Shop collections">
                <div className="mega-menu-inner">
                  {megaMenuColumns.map(col => (
                    <div key={col.title} className="mega-col">
                      <p className="mega-col-title">{col.title}</p>
                      <ul>
                        {col.links.map(([label, href]) => (
                          <li key={label}>
                            <Link href={href} onClick={() => setShopOpen(false)}>
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="mega-feature">
                    <p className="kicker">Signature Reserve</p>
                    <strong>Nocturne Oud</strong>
                    <p>Aged Cambodian oud, black rose &amp; dark leather.</p>
                    <Link href="/products/nocturne-oud" className="text-link" onClick={() => setShopOpen(false)}>
                      Explore edition
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {topNavLinks.map(([label, href]) => (
              <Link key={label} className="nav-link" href={href}>
                {label}
              </Link>
            ))}
          </nav>

          {/* Right-side tools */}
          <div className="mast-tools">
            <button className="tool-icon-btn" aria-label="Search fragrances" onClick={() => setPanel('Search')}>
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
            <Link className="tool-icon-link tool-wishlist-link" href="/wishlist" aria-label={`Wishlist (${wishlist.items.length})`} title="Wishlist">
              <HeartIcon />
              {wishlist.items.length > 0 && <span className="tool-badge">{wishlist.items.length}</span>}
            </Link>
            <button className="bag-trigger" onClick={() => setPanel('Bag')}>
              Bag ({bag.length})
            </button>
          </div>
        </header>

        <main>
          {children((item, quantity = 1) => {
            save([...bag, ...Array<Product>(quantity).fill(item)])
            setPanel('Bag')
          })}
        </main>
      </div>

      {/* Multi-column footer matching lattafapakistan.com structure in Scentigrade° obsidian & gold theme */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-col footer-about">
            <Link className="logo" href="/">
              Scentigrade°
            </Link>
            <h3 className="footer-heading">About Us</h3>
            <p className="footer-copy">
              Scentigrade° brings the timeless elegance of modern Arabian perfumery to discerning fragrance lovers — uniting rare oud, saffron, and luminous botanicals crafted for lasting presence.
            </p>
            <div className="footer-contact-mini">
              <span>Concierge: concierge@scentigrade.com</span>
              <span>WhatsApp &amp; Support: +92 300 4227251</span>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Explore Scentigrade°</h3>
            <ul className="footer-list">
              {exploreFooterLinks.map(([name, url]) => (
                <li key={name}>
                  <Link href={url}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Know More</h3>
            <ul className="footer-list">
              {knowMoreFooterLinks.map(([name, url]) => (
                <li key={name}>
                  <Link href={url}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Follow Us</h3>
            <ul className="footer-social">
              <li>
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com" target="_blank" rel="noreferrer">
                  TikTok
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
                  YouTube
                </a>
              </li>
            </ul>
            <div className="footer-newsletter">
              <p className="footer-newsletter-label">Private Atelier Dispatches</p>
              {newsletterDone ? (
                <p className="footer-newsletter-thanks">Welcome to the Scentigrade° circle.</p>
              ) : (
                <form className="footer-newsletter-form" onSubmit={handleNewsletter}>
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={e => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address for newsletter"
                  />
                  <button type="submit" className="solid">
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <small>© 2026 Scentigrade°. All rights reserved.</small>
          <div className="footer-legal-links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms-of-service">Terms of Use</Link>
          </div>
        </div>
      </footer>

      {panel && (
        <dialog
          ref={dialog}
          onCancel={close}
          onClick={e => {
            if (e.target === dialog.current) close()
          }}
          className={'panel panel-' + panel.toLowerCase()}
          aria-label={panel}
        >
          <div className="panel-body">
            <div className="panel-head">
              <span>{panel === 'Bag' ? 'Shopping bag (' + bag.length + ')' : panel}</span>
              <button aria-label={'Close ' + panel} onClick={close}>
                {panel === 'Menu' ? <MenuMark open /> : '×'}
              </button>
            </div>

            {panel === 'Menu' && (
              <nav className="menu-links" aria-label="Mobile navigation">
                <div className="mobile-shop-group">
                  <button
                    type="button"
                    className="mobile-accordion-btn"
                    aria-expanded={mobileShopOpen}
                    onClick={() => setMobileShopOpen(o => !o)}
                  >
                    <span>Shop</span>
                    <span>{mobileShopOpen ? '−' : '+'}</span>
                  </button>
                  {mobileShopOpen && (
                    <div className="mobile-shop-sub">
                      {megaMenuColumns.map(col => (
                        <div key={col.title} className="mobile-sub-col">
                          <p className="mega-col-title">{col.title}</p>
                          {col.links.map(([label, href]) => (
                            <Link key={label} href={href} onClick={close}>
                              {label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {topNavLinks.map(([name, url]) => (
                  <Link href={url} key={name} onClick={close}>
                    {name}
                  </Link>
                ))}
                <Link href="/wishlist" onClick={close}>
                  Wishlist ({wishlist.items.length})
                </Link>
                <Link href={user ? '/account' : '/login'} onClick={close}>
                  {user ? `Account (${user.firstName})` : 'Login / Sign Up'}
                </Link>
              </nav>
            )}

            {panel === 'Search' && <FragranceSearch onChoose={close} />}

            {panel === 'Bag' && (
              <>
                {bag.length ? (
                  <>
                    {bag.map((p, i) => (
                      <div className="bag-row" key={i}>
                        <img src={p.image} alt="" />
                        <div>
                          {p.name}
                          <small>
                            {p.size} · ${p.price}
                          </small>
                        </div>
                        <button className="text-link" onClick={() => save(bag.filter((_, j) => i !== j))}>
                          Remove
                        </button>
                      </div>
                    ))}
                    <p className="subtotal">
                      Subtotal <b>${bag.reduce((n, p) => n + p.price, 0)}</b>
                    </p>
                  </>
                ) : (
                  <p>Your bag is empty.</p>
                )}
                <div className="bag-actions">
                  <Link className="solid" href="/collections/all" onClick={close}>
                    Continue shopping
                  </Link>
                  {bag.length > 0 && (
                    <Link className="text-link" href={user ? '/account' : '/login'} onClick={close}>
                      {user ? 'Proceed to account' : 'Sign in for faster checkout'}
                    </Link>
                  )}
                </div>
              </>
            )}
          </div>
        </dialog>
      )}
    </MotionConfig>
  )
}
